import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, ''); // Remove trailing slash
  const pathname = url.pathname.startsWith(base) 
    ? url.pathname.replace(base, '') 
    : url.pathname;
    
  const [, lang] = pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

export function useTranslatedPath(lang: keyof typeof ui) {
  return function translatePath(path: string, l: string = lang) {
    const base = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL;
    const translatedPath = l === defaultLang ? path : `/${l}${path}`;
    // Ensure we don't end up with double slashes if path starts with /
    const finalPath = (base + translatedPath).replace(/\/+/g, '/');
    return finalPath || '/';
  }
}

export function getPathWithoutLang(url: URL) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let pathname = url.pathname.startsWith(base) 
    ? url.pathname.replace(base, '') 
    : url.pathname;
    
  const parts = pathname.split('/');
  if (parts[1] in ui) {
    return '/' + parts.slice(2).join('/');
  }
  return pathname;
}
