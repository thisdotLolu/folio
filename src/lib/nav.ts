import { goto } from '$app/navigation';

/**
 * Shared nav click handler.
 * - "#section" on the home page  -> smooth scroll
 * - "#section" on any other page -> go home, SvelteKit scrolls to the hash
 * - "/route"                     -> normal client-side navigation
 */
export function navigate(path: string) {
  if (path.startsWith('#')) {
    if (window.location.pathname !== '/') return goto('/' + path);
    document
      .getElementById(path.slice(1))
      ?.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    return;
  }
  return goto(path);
}
