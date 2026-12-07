/**
 * Paths that are relative to the site root rather than to the page.
 *
 * Every page is a static entry, and the hardware work now lives one directory
 * down (`hardware/ego-capture.html`), so a plain `research.html` link written
 * in a shared component would resolve under `/hardware/`. Each entry's HTML
 * declares how far it sits from the root in `window.__SITE_ROOT__`
 * (`./` for the root pages, `../` for the hardware page); this helper turns a
 * root-relative path into a URL the current page can use, without forcing the
 * build to an absolute base.
 */
const root = (typeof window !== 'undefined' && window.__SITE_ROOT__) || './'

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i

export function sitePath(path: string): string {
  if (!path || path.startsWith('#') || ABSOLUTE.test(path)) return path
  return `${root}${path.replace(/^\.?\//, '')}`
}
