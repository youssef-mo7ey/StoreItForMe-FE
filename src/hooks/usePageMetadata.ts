import { useEffect } from "react";

export default function usePageMetadata(title: string, icon: string) {
  useEffect(() => {
    document.title = title || 'StoreIt4Me';

    const favicon = document.querySelector("link[rel='icon']") || (() => {
      const link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
      return link;
    })();

    favicon.href = icon || '/favicon.ico';
  }, [title, icon]);
}