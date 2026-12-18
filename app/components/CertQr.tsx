"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

// The verification code on the certificate. It is drawn in the browser as SVG so
// it stays sharp in print, and it keeps the quiet zone off so the sheet can
// control the spacing around it.

export default function CertQr({ value, size = 84 }: { value: string; size?: number }) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let alive = true;
    QRCode.toString(value, { type: "svg", margin: 0, errorCorrectionLevel: "M", width: size })
      .then((markup) => {
        if (alive) setSvg(markup);
      })
      .catch(() => {
        if (alive) setSvg("");
      });
    return () => {
      alive = false;
    };
  }, [value, size]);

  return (
    <div
      aria-label={value}
      style={{ width: size, height: size }}
      className="[&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
