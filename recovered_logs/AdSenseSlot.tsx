"import React, { useEffect, useState } from 'react';

interface AdSenseSlotProps {
  client?: string;
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal';
  responsive?: 'true' | 'false';
  className?: string;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  client = "ca-pub-3940256099942544", // Google AdSense Sandbox Test client ID by default
  slot = "6304956041",               // AdSense Sandbox Test slot ID by default
  format = "auto",
  responsive = "true",
  className = "",
}) => {
  const [isDev, setIsDev] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.includes('192.168.');
      setIsDev(isLocal);

      if (!isLocal) {
        try {
          // @ts-ignore
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
          console.error("AdSense trigger error:", e);
        }
      }
    }
  }, []);

  return (
    <div className={`w-full select-none ${className}`}>
      {isDev ? (
        // Ultra-premium Sponsor Skeleton Box for development mode to wow users and show realistic spaces
        <div className="adsense-premium-box flex flex-col md:flex-row items-center justify-between gap-4 py-5 px-6 min-h-[110px] group transition-all duration-300">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm shadow-primary/5 transition-transform group-hover:scale-105">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="space-y-
<truncated 2265 bytes>