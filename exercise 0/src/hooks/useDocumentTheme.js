import { useEffect } from 'react';

/** The only theme side effect lives outside the reducer. */
export function useDocumentTheme(theme) {
  useEffect(() => {
    const root = document.documentElement;
    const previousTheme = root.getAttribute('data-theme');
    root.dataset.theme = theme;
    return () => {
      if (previousTheme === null) root.removeAttribute('data-theme');
      else root.setAttribute('data-theme', previousTheme);
    };
  }, [theme]);
}
