import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSenseSlotProps {
  adClient?: string;
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  className?: string;
}

export default function AdSenseSlot({
  adClient = "ca-pub-XXXXXXXXXXXXXXXX",
  adSlot = "XXXXXXXXXX",
  adFormat = "auto",
  fullWidthResponsive = true,
  className = "",
}: AdSenseSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense not loaded yet, silently ignore
    }
  }, []);

  return (
    <div
      className={`mx-auto my-4 flex min-h-[90px] items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-[#161B22]/40 ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}