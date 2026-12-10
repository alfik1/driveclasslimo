import "server-only";

const DATA_CENTRES = ["zoho.com", "zoho.eu", "zoho.in", "zoho.com.au", "zoho.com.cn", "zoho.jp", "zoho.sa", "zohocloud.ca", "zoho.ae", "zoho.sg", "zoho.uk"];

/** Only account-owned public installation URLs are ever passed to the browser. */
export function zohoScriptUrl(value: string | undefined, product: "salesiq" | "pagesense") {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.hash) return undefined;
    const hosts = product === "salesiq"
      ? DATA_CENTRES.flatMap((dc) => [`salesiq.${dc}`, `salesiq.${dc.replace("zoho.", "zohopublic.")}`])
      : ["cdn.pagesense.io", "cdn.pagesense.com"];
    if (!hosts.includes(url.hostname)) return undefined;
    if (product === "salesiq" && (url.pathname !== "/widget" || !url.searchParams.get("wc"))) return undefined;
    if (product === "pagesense" && (!url.pathname.startsWith("/js/") || !url.pathname.endsWith(".js"))) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

export function zohoServerOrigin(value: string, service: "accounts" | "analyticsapi") {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash || !DATA_CENTRES.some((dc) => url.hostname === `${service}.${dc}`)) {
    throw new Error("Invalid Zoho service origin");
  }
  return url.origin;
}
