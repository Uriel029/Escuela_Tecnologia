import { useEffect, useRef, useState } from 'react';
import { ScrollDirection } from '../types';

export const useScrollDirection = (): ScrollDirection => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>({
    direction: 'down',
    lastScrollY: 0,
  });

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
      
      setScrollDirection(prev => {
        const direction = currentScrollY > prev.lastScrollY ? 'down' : 'up';
        return { direction, lastScrollY: currentScrollY };
      });

      // Clear existing timeout
      if (timeoutId) clearTimeout(timeoutId);
      
      // Set new timeout to throttle scroll events
      timeoutId = setTimeout(() => {
        setScrollDirection(prev => ({ ...prev }));
      }, 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return scrollDirection;
};
