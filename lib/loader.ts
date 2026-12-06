/** Key remembered for the browser session, so the first-load screen plays once per visit, not on every page. */
export const LOADER_SEEN_KEY = 'et-loader-seen'

/**
 * Runs before first paint (an inline script in the root layout): decides whether this visit plays the loader.
 * `data-loader="on"` = play it, `"skip"` = already seen this session (or storage unavailable). The loader markup
 * is in the server HTML, so a first visit paints it immediately, with no flash of unloaded content; a returning
 * visit hides it with CSS before anything is painted.
 *
 * Kept out of the 'use client' SiteLoader module so the (server) root layout can read the string.
 */
export const LOADER_BOOT_SCRIPT = `try{document.documentElement.setAttribute('data-loader',sessionStorage.getItem('${LOADER_SEEN_KEY}')?'skip':'on')}catch(e){document.documentElement.setAttribute('data-loader','skip')}`
