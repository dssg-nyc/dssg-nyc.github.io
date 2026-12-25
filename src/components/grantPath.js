// The grant preview lives at its own search-friendly path. The default build
// keeps its existing homepage at "/".
export const GRANT_PATH = '/nonprofit-technology-grant';
export const homePath = import.meta.env.VITE_GRANT_REVIEW_MODE === 'true' ? GRANT_PATH : '/';
