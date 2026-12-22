import { useEffect } from "react";

const ADSENSE_SLOT_ID = (import.meta.env.VITE_ADSENSE_SLOT_ID || "").trim();

export function AdSenseSlot() {
  useEffect(() => {
    if (!ADSENSE_SLOT_ID) return;
    try {
      if (typeof window !== "undefined" && (window as any).adsbygoogle) {
        (window as any).adsbygoogle.push({});
      }
    } catch (error) {
      console.warn("AdSense push failed", error);
    }
  }, []);

  // Avoid rendering a placeholder unit that paints a blank white block.
  if (!ADSENSE_SLOT_ID) return null;

  return (
    <div className="adsense-slot flex justify-center px-4 py-4">
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", maxWidth: 728, minHeight: 90 }}
        data-ad-client="ca-pub-4650201068372958"
        data-ad-slot={ADSENSE_SLOT_ID}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
