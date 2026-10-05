import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const RouteScrollManager = () => {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, search]);

  return null;
};