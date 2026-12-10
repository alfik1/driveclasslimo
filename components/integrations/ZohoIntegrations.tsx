import { zohoScriptUrl } from "@/lib/zoho-config";
import SalesIQWidget from "./SalesIQWidget";

/** Keep PageSense's asynchronous vendor snippet in the document head. */
export function ZohoPageSense() {
  const src = zohoScriptUrl(process.env.ZOHO_PAGESENSE_SCRIPT_URL, "pagesense");
  if (!src) return null;
  return (
    <>
      <script id="zoho-pagesense-init" dangerouslySetInnerHTML={{ __html: "window.pagesense=window.pagesense||[];" }} />
      <script id="zoho-pagesense" src={src} async />
    </>
  );
}

export function ZohoSalesIQ() {
  const src = zohoScriptUrl(process.env.ZOHO_SALESIQ_WIDGET_URL, "salesiq");
  return src ? <SalesIQWidget src={src} /> : null;
}
