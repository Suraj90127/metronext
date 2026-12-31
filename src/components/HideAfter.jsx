'use client';

import { useEffect, useState } from 'react';

// Shows its children until the given time, then hides them in the browser.
// Static pages built before the cutoff keep the HTML until they revalidate; this hides it on the dot.
export default function HideAfter({ until, children }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const left = until - Date.now();
    if (left <= 0) { setHidden(true); return; }
    // setTimeout tops out at about 24.8 days; the cutoff is always much closer than that.
    const t = setTimeout(() => setHidden(true), Math.min(left, 2 ** 31 - 1));
    return () => clearTimeout(t);
  }, [until]);
  return hidden ? null : children;
}
