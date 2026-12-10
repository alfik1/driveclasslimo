"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { initializeSalesIQ } from "@/lib/zoho-events";

export default function SalesIQWidget({ src }: { src: string }) {
  const [initialized, setInitialized] = useState(false);
  useEffect(() => {
    initializeSalesIQ();
    setInitialized(true);
  }, []);

  // The initialization effect completes before the vendor script can execute.
  return initialized ? <Script id="zsiqscript" src={src} strategy="afterInteractive" /> : null;
}
