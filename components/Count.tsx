'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** goatcounter: counts page views without cookies. also counts client-side page changes. */
declare global { interface Window { goatcounter?: { count?: (o: { path: string }) => void } } }
export default function Count() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; } // the first view is counted by count.js itself
    try { window.goatcounter?.count?.({ path }); } catch {}
  }, [path]);
  return null;
}
