import { useLayoutEffect, useState } from "react";

/** Height of the preview page's notice bar ([data-preview-banner], pages/preview.tsx),
 *  so a site's fixed header can sit below it. 0 everywhere else. */
export function usePreviewBannerHeight(): number {
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    const bar = document.querySelector<HTMLElement>("[data-preview-banner]");
    if (!bar) return;
    const ro = new ResizeObserver(() => setH(bar.offsetHeight));
    ro.observe(bar);
    return () => ro.disconnect();
  }, []);
  return h;
}
