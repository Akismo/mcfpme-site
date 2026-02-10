import { useEffect } from 'react';

export const useScrollTop = (dependency: any) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [dependency]);
};