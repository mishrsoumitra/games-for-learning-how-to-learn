/**
 * Back goes one step up, never through the browser's history: a run to its activity, a deck
 * review to its deck, any other page to the first page of its section, and a section to Study
 * Lab's first page. On Study Lab's first page there is no step left inside the app, so this
 * returns null and Back goes to the page that lists all the labs.
 */
export function parentPath(pathname: string): string | null {
  const parts = pathname.split('/').filter(Boolean);
  const [section, item] = parts;
  if (!section) return null;
  if (section === 'activities') return item && parts.length > 2 ? `/activities/${item}` : '/';
  if (section === 'flashcards' && item && parts.length > 2) return `/flashcards/${item}`;
  return parts.length > 1 ? `/${section}` : '/';
}

/** The page that lists all the labs: the folder Study Lab is served from sits inside it. */
export const ALL_LABS_URL = import.meta.env.BASE_URL.replace(/[^/]+\/$/, '') || '/';
