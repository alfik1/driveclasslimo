// Small isolated checks of SDK queues and configuration boundaries; no network calls.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

function load(relative, extra = {}) {
  const source = fs.readFileSync(path.resolve(__dirname, "..", relative), "utf8");
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, URL, require: (name) => { if (name !== "server-only") throw new Error(`Unexpected import: ${name}`); }, ...extra });
  return exports;
}

const { zohoScriptUrl, zohoServerOrigin } = load("lib/zoho-config.ts");
for (const domain of ["salesiq.zohopublic.com", "salesiq.zohopublic.in", "salesiq.zoho.eu", "salesiq.zohopublic.sa"]) {
  const url = `https://${domain}/widget?wc=public-widget-code`;
  assert.equal(zohoScriptUrl(url, "salesiq"), url);
}
for (const url of [undefined, "", "<script>bad</script>", "javascript:alert(1)", "http://salesiq.zohopublic.com/widget?wc=x", "https://salesiq.zohopublic.com.evil.test/widget?wc=x", "https://salesiq.zohopublic.com/widget", "https://secret@salesiq.zohopublic.com/widget?wc=x"]) {
  assert.equal(zohoScriptUrl(url, "salesiq"), undefined);
}
assert.equal(zohoScriptUrl("https://cdn.pagesense.io/js/account/project.js", "pagesense"), "https://cdn.pagesense.io/js/account/project.js");
assert.equal(zohoScriptUrl("https://other.example/js/account/project.js", "pagesense"), undefined);
assert.equal(zohoServerOrigin("https://accounts.zoho.sa", "accounts"), "https://accounts.zoho.sa");
assert.throws(() => zohoServerOrigin("https://accounts.zoho.com.evil.test", "accounts"));
assert.throws(() => zohoServerOrigin("https://secret@accounts.zoho.com", "accounts"));
console.log("PASS public script URL and private OAuth host validation");

const window = {};
const sdk = load("lib/zoho-events.ts", { window });
sdk.trackReservationEvent("reservation_email_submitted"); // Missing SDKs are harmless.
const pagesense = [];
window.pagesense = pagesense;
sdk.initializeSalesIQ();
sdk.trackReservationEvent("reservation_whatsapp_handoff");
const salesiq = [];
window.$zoho.salesiq.visitor = { customaction: (event) => salesiq.push(event) };
window.$zoho.salesiq.ready();
assert.deepEqual(salesiq, ["reservation_whatsapp_handoff"]);
assert.equal(JSON.stringify(pagesense), JSON.stringify([["trackEvent", "reservation_whatsapp_handoff"]]));
sdk.trackReservationEvent("reservation_email_submitted");
assert.deepEqual(salesiq, ["reservation_whatsapp_handoff", "reservation_email_submitted"]);
window.pagesense = { push() { throw new Error("blocked"); } };
sdk.trackReservationEvent("reservation_email_submitted");
assert.equal(salesiq.length, 3, "PageSense failure must not prevent SalesIQ tracking");
window.$zoho.salesiq.visitor.customaction = () => { throw new Error("blocked"); };
assert.doesNotThrow(() => sdk.trackReservationEvent("reservation_email_submitted"));
console.log("PASS missing SDK, queued events, readiness and independent SDK failures");

// A blocked widget cannot make the in-memory pre-ready queue grow without bound.
const blocked = {};
const blockedSdk = load("lib/zoho-events.ts", { window: blocked });
blockedSdk.initializeSalesIQ();
for (let i = 0; i < 100; i++) blockedSdk.trackReservationEvent("reservation_email_submitted");
let flushed = 0;
blocked.$zoho.salesiq.visitor = { customaction() { flushed++; } };
blocked.$zoho.salesiq.ready();
assert.equal(flushed, 20);
console.log("PASS bounded pre-ready queue and event-name-only payloads");
