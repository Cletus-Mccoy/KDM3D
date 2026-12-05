import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { metaFor } from '../site';

/** Keeps the tab title right after client-side navigation; crawlers get the prerendered head. */
export function usePageTitle() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    document.title = metaFor(pathname).title;
    // Only on client-side page changes: a first load with #contact must keep its position.
    if (previous.current !== pathname && !hash) window.scrollTo(0, 0);
    previous.current = pathname;
  }, [pathname, hash]);
}
