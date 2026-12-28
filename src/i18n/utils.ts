import type { Locale } from '@/config/site';
import { routeMap, type RouteKey } from '@/i18n/ui';

export function getRoute(key: RouteKey, lang: Locale): string {
  return routeMap[key][lang];
}

export function getAlternatePath(currentKey: RouteKey, currentLang: Locale): string {
  const targetLang: Locale = currentLang === 'en' ? 'es' : 'en';
  return routeMap[currentKey][targetLang];
}

export function getFullUrl(path: string, siteUrl: string): string {
  return new URL(path, siteUrl).toString();
}
