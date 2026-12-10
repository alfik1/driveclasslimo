// Runs the real production API against local HTTP stand-ins for Resend and Zoho.
// No real email or Analytics data is sent. Run after npm run build.
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { spawn } = require("node:child_process");
const { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } = require("node:fs");
const http = require("node:http");
const { tmpdir } = require("node:os");
const path = require("node:path");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const listen = (server) => new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
let mode = "success";
const calls = [];
let zohoMode = "success";
const tokenCalls = [];
const imports = [];
const rows = new Map();
const mock = http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "application/json");
  if (url.pathname === "/oauth/v2/token") {
    tokenCalls.push(new URLSearchParams(body));
    if (zohoMode === "oauth-error") return res.end(JSON.stringify({ error: "invalid_client_secret" }));
    return res.end(JSON.stringify({ access_token: `mock-token-${tokenCalls.length}`, expires_in: 3600 }));
  }
  if (url.pathname.startsWith("/restapi/")) {
    const form = await new Request(url, { method: "POST", headers: req.headers, body }).formData();
    const data = JSON.parse(await form.get("FILE").text());
    imports.push({ config: JSON.parse(url.searchParams.get("CONFIG")), data, headers: req.headers, path: url.pathname });
    if (zohoMode === "timeout") return;
    if (zohoMode === "unauthorized") { zohoMode = "success"; res.writeHead(401); return res.end("{}"); }
    if (zohoMode === "import-error") { res.writeHead(500); return res.end(JSON.stringify({ message: "Private Zoho detail" })); }
    if (zohoMode === "logical-error") return res.end(JSON.stringify({ status: "failure" }));
    for (const row of data) rows.set(row["Request ID"], row);
    return res.end(JSON.stringify({ status: "success", data: { importSummary: { successRowCount: 1 } } }));
  }
  calls.push({ headers: req.headers, body: JSON.parse(body) });
  res.setHeader("Content-Type", "application/json");
  if (mode === "timeout") return; // Server-side AbortSignal must end this request.
  if (mode === "disconnect") return req.socket.destroy();
  if (mode === "reject") {
    res.writeHead(403);
    return res.end(JSON.stringify({ message: "Private provider detail", name: "validation_error" }));
  }
  res.end(JSON.stringify(mode === "malformed" ? {} : { id: "mock-email-id" }));
});

const fixture = () => ({
  requestId: randomUUID(), tripType: "airport", vehicleId: "standard-sedan",
  pickup: "Riyadh Airport (RUH)", dropoff: "Riyadh city centre",
  date: "2030-12-15", time: "14:30", passengers: 2, website: "",
});

let child;
let base;
let output = "";
let checks = 0;
let temp;
async function start(configured, analytics = false) {
  const portFinder = http.createServer();
  await listen(portFinder);
  const port = portFinder.address().port;
  await new Promise((resolve) => portFinder.close(resolve));
  base = `http://127.0.0.1:${port}`;
  child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: path.resolve(__dirname, ".."),
    windowsHide: true,
    env: { ...process.env, NODE_ENV: "production", NODE_OPTIONS: `--require="${path.join(temp, "redirect.cjs").replaceAll("\\", "/")}"`,
      RESEND_API_KEY: configured ? "re_local_test_only" : "",
      ZOHO_ANALYTICS_CLIENT_ID: analytics ? "mock-client" : "", ZOHO_ANALYTICS_CLIENT_SECRET: analytics ? "mock-secret" : "", ZOHO_ANALYTICS_REFRESH_TOKEN: analytics ? "mock-refresh" : "",
      ZOHO_ANALYTICS_ORG_ID: analytics ? "123" : "", ZOHO_ANALYTICS_WORKSPACE_ID: analytics ? "456" : "", ZOHO_ANALYTICS_VIEW_ID: analytics ? "789" : "",
      ZOHO_ANALYTICS_ACCOUNTS_URL: "https://accounts.zoho.com", ZOHO_ANALYTICS_API_URL: "https://analyticsapi.zoho.com",
      RESEND_FROM_EMAIL: configured ? "Drive Class Limo <reservations@driveclasslimo.com>" : "" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (data) => { output = (output + data).slice(-4000); });
  child.stderr.on("data", (data) => { output = (output + data).slice(-4000); });
  child.on("error", (error) => { output += error.message; });
  for (let attempt = 0; attempt < 100; attempt++) {
    try { await fetch(`${base}/api/reservations`); return; } catch { await delay(100); }
    if (child.exitCode !== null) break;
  }
  throw new Error(`Could not start Next.js: ${output}`);
}
async function stop() {
  if (!child || child.exitCode !== null) return;
  const exited = new Promise((resolve) => child.once("exit", resolve));
  child.kill();
  await exited;
}
async function send(body = fixture(), extra = {}) {
  return fetch(`${base}/api/reservations`, {
    method: "POST", headers: { Origin: base, "Content-Type": "application/json", ...extra },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
async function check(label, run) {
  await run();
  checks++;
  console.log(`PASS ${label}`);
}
async function until(condition) {
  for (let i = 0; i < 100; i++) { if (condition()) return; await delay(100); }
  throw new Error(`Background work did not complete: ${output}`);
}

(async () => {
  await listen(mock);
  temp = mkdtempSync(path.join(tmpdir(), "driveclasslimo-check-"));
  const mockUrl = `http://127.0.0.1:${mock.address().port}/emails`;
  writeFileSync(path.join(temp, "redirect.cjs"), `
    const original = globalThis.fetch;
    globalThis.fetch = (input, init) => {
      const url = typeof input === "string" ? input : input.url || String(input);
      if (url === "https://api.resend.com/emails") return original(${JSON.stringify(mockUrl)}, init);
      if (url.startsWith("https://accounts.zoho.com/") || url.startsWith("https://analyticsapi.zoho.com/")) {
        const target = new URL(url); return original(${JSON.stringify(new URL(mockUrl).origin)} + target.pathname + target.search, init);
      }
      if (url.startsWith("http://127.0.0.1:")) return original(input, init);
      throw new Error("External network is disabled in the reservation API check");
    };
  `);
  await start(true);
  await check("GET cannot send email", async () => assert.equal((await fetch(`${base}/api/reservations`)).status, 405));
  await check("WhatsApp handoff needs no email configuration or email send", async () => {
    const before = calls.length;
    const response = await send({ ...fixture(), channel: "whatsapp" });
    assert.equal(response.status, 200);
    assert.equal(calls.length, before);
  });
  await check("unknown channels are rejected", async () => {
    assert.equal((await send({ ...fixture(), channel: "other" })).status, 400);
  });
  await check("trip-only request sends to the fixed recipient", async () => {
    const response = await send();
    assert.equal(response.status, 200, `Response: ${await response.clone().text()}; server: ${output}`);
    assert.deepEqual(await response.json(), { ok: true });
    assert.deepEqual(calls.at(-1).body.to, ["info@driveclasslimo.com"]);
    assert.equal(calls.at(-1).body.reply_to, undefined);
    assert.equal(calls.at(-1).headers.authorization, "Bearer re_local_test_only");
    for (const value of ["Airport transfer", "Standard sedan", "Riyadh Airport (RUH)", "2030-12-15", "14:30", "2"]) {
      assert.ok(calls.at(-1).body.text.includes(value), `Email missing ${value}`);
    }
  });
  await check("retry forwards the same idempotency key and payload", async () => {
    const body = fixture();
    await send(body); await send(body);
    assert.equal(calls.at(-1).headers["idempotency-key"], calls.at(-2).headers["idempotency-key"]);
    assert.deepEqual(calls.at(-1).body, calls.at(-2).body);
  });
  await check("Arabic locations work without personal details", async () => {
    const response = await send({ ...fixture(), pickup: "مطار الرياض" });
    assert.equal(response.status, 200);
    assert.ok(calls.at(-1).body.text.includes("مطار الرياض"));
    assert.equal(calls.at(-1).body.reply_to, undefined);
  });
  await check("optional phone is included in reservation emails", async () => {
    assert.equal((await send({ ...fixture(), phone: "+966 56 729 8661" })).status, 200);
    assert.ok(calls.at(-1).body.text.includes("Phone: +966 56 729 8661"));
  });
  await check("Arabic phone digits are accepted and normalized", async () => {
    assert.equal((await send({ ...fixture(), phone: "٠٥٦٧٢٩٨٦٦١" })).status, 200);
    assert.ok(calls.at(-1).body.text.includes("Phone: 0567298661"));
  });
  await check("unrequested name and customer email are discarded", async () => {
    assert.equal((await send({ ...fixture(), name: "Do not include", email: "private@example.com" })).status, 200);
    const sent = JSON.stringify(calls.at(-1).body);
    assert.ok(!sent.includes("Do not include") && !sent.includes("private@example.com"));
  });
  await check("browser cannot override recipient or sender", async () => {
    assert.equal((await send({ ...fixture(), to: "other@example.com", from: "fake@example.com" })).status, 200);
    assert.deepEqual(calls.at(-1).body.to, ["info@driveclasslimo.com"]);
    assert.equal(calls.at(-1).body.from, "Drive Class Limo <reservations@driveclasslimo.com>");
  });
  await check("invalid fields never reach Resend", async () => {
    const before = calls.length;
    for (const patch of [{ phone: "bad" }, { phone: "123" }, { phone: "++966567298661" }, { phone: "1".repeat(41) }, { phone: "+966567\r\n298661" }, { phone: 966567298661 }, { date: "2030-02-30" }, { date: "2000-01-01" }, { time: "25:00" }, { passengers: 4 }, { passengers: "2" }, { vehicleId: "fake" }, { tripType: "fake" }, { pickup: " " }, { pickup: "Injected\r\nBcc: x@y.com" }, { requestId: "bad" }]) {
      const response = await send({ ...fixture(), ...patch });
      assert.equal(response.status, 400, `Accepted ${JSON.stringify(patch)}`);
      assert.ok((await response.json()).fields.length);
    }
    assert.equal(calls.length, before);
  });
  await check("malformed JSON, non-object and oversized input are rejected", async () => {
    assert.equal((await send("{")).status, 400);
    assert.equal((await send("null")).status, 400);
    assert.equal((await send({ ...fixture(), pickup: "x".repeat(9000) })).status, 413);
    assert.equal((await send(fixture(), { "Content-Type": "text/plain" })).status, 415);
  });
  await check("cross-site requests, missing origin and honeypot never send", async () => {
    const before = calls.length;
    assert.equal((await send(fixture(), { Origin: "https://other.example" })).status, 403);
    assert.equal((await send(fixture(), { Origin: "" })).status, 403);
    assert.equal((await send(fixture(), { "Sec-Fetch-Site": "cross-site" })).status, 403);
    assert.equal((await send({ ...fixture(), website: "spam" })).status, 403);
    assert.equal(calls.length, before);
  });
  for (const nextMode of ["reject", "malformed", "disconnect", "timeout"]) {
    await check(`provider ${nextMode} cannot produce false success`, async () => {
      mode = nextMode;
      const response = await send();
      assert.equal(response.status, nextMode === "timeout" ? 504 : 502);
      const body = await response.text();
      assert.ok(!body.includes("Private provider detail") && !body.includes("re_local_test_only"));
    });
  }
  await stop();
  await start(false);
  await check("missing credentials fail safely without contacting Resend", async () => {
    const before = calls.length;
    assert.equal((await send()).status, 503);
    assert.equal(calls.length, before);
  });
  await check("WhatsApp handoff still works without Resend or Zoho keys", async () => {
    assert.equal((await send({ ...fixture(), channel: "whatsapp" })).status, 200);
    assert.equal(imports.length, 0);
    assert.equal(tokenCalls.length, 0);
  });
  await stop();
  mode = "success";
  await start(true, true);
  await check("accepted email syncs a trip-only row with server credentials", async () => {
    const booking = fixture();
    const response = await send({ ...booking, phone: "+966500000002", name: "Never export me", email: "private@example.com" });
    assert.equal(response.status, 200);
    await until(() => rows.has(booking.requestId));
    const row = rows.get(booking.requestId);
    assert.equal(row.Event, "email_submitted");
    assert.equal(row.Channel, "email");
    assert.equal(row["Pickup Location"], booking.pickup);
    assert.equal(row.Passengers, 2);
    assert.ok(!JSON.stringify(row).includes("Never export me") && !JSON.stringify(row).includes("private@example.com") && !JSON.stringify(row).includes("+966500000002"));
    assert.equal(imports.at(-1).path, "/restapi/v2/workspaces/456/views/789/data");
    assert.equal(imports.at(-1).headers["zanalytics-orgid"], "123");
    assert.equal(imports.at(-1).headers.authorization, "Zoho-oauthtoken mock-token-1");
    assert.equal(tokenCalls[0].get("grant_type"), "refresh_token");
    assert.equal(tokenCalls[0].get("client_secret"), "mock-secret");
    assert.ok(!(await response.text()).includes("mock-secret"));
  });
  await check("retry uses updateadd matching Request ID and reuses OAuth token", async () => {
    const booking = fixture();
    const tokenCount = tokenCalls.length;
    const size = rows.size;
    await send(booking);
    await until(() => rows.has(booking.requestId));
    const before = imports.length;
    await send(booking);
    await until(() => imports.length > before);
    assert.equal(imports.at(-1).config.importType, "updateadd");
    assert.deepEqual(imports.at(-1).config.matchingColumns, ["Request ID"]);
    assert.equal(rows.size, size + 1);
    assert.equal(tokenCalls.length, tokenCount);
  });
  await check("WhatsApp Analytics records a handoff without sending email", async () => {
    const booking = { ...fixture(), channel: "whatsapp" };
    const emailCount = calls.length;
    assert.equal((await send(booking)).status, 200);
    await until(() => rows.has(booking.requestId));
    assert.equal(rows.get(booking.requestId).Event, "whatsapp_handoff");
    assert.equal(calls.length, emailCount);
  });
  await check("Resend rejection never syncs a submitted reservation", async () => {
    mode = "reject";
    const before = imports.length;
    assert.equal((await send()).status, 502);
    await delay(150);
    assert.equal(imports.length, before);
    mode = "success";
  });
  for (const failure of ["import-error", "logical-error", "timeout"]) {
    await check(`Zoho ${failure} does not block email success`, async () => {
      zohoMode = failure;
      const failuresBefore = (output.match(/Zoho Analytics: reservation sync failed/g) || []).length;
      const before = imports.length;
      const started = Date.now();
      const response = await send();
      assert.equal(response.status, 200);
      assert.ok(Date.now() - started < 4000, "Analytics delayed the reservation response");
      await until(() => imports.length > before);
      await until(() => (output.match(/Zoho Analytics: reservation sync failed/g) || []).length > failuresBefore);
    });
  }
  await check("401 refreshes the token once and retries the same upsert", async () => {
    zohoMode = "unauthorized";
    const count = tokenCalls.length;
    const booking = fixture();
    assert.equal((await send(booking)).status, 200);
    await until(() => rows.has(booking.requestId));
    assert.equal(tokenCalls.length, count + 1);
    assert.equal(imports.at(-1).data[0]["Request ID"], imports.at(-2).data[0]["Request ID"]);
  });
  await stop();
  zohoMode = "oauth-error";
  await start(true, true);
  await check("OAuth failure remains private and does not undo accepted email", async () => {
    const before = tokenCalls.length;
    const imported = imports.length;
    const response = await send();
    assert.equal(response.status, 200);
    await until(() => tokenCalls.length > before);
    assert.equal(imports.length, imported);
    assert.deepEqual(await response.json(), { ok: true });
  });
  console.log(`${checks} checks passed against local Resend and Zoho simulations; no real email or Analytics writes.`);
})().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => {
  await stop();
  mock.closeAllConnections();
  await new Promise((resolve) => mock.close(resolve));
  if (temp) { unlinkSync(path.join(temp, "redirect.cjs")); rmdirSync(temp); }
});
