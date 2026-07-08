/* Cross-section case opener: Skills rows (or anything) can open a project
   case file by slug; the Projects section listens. */
export const OPEN_EVENT = 'ao-open-case'

export function openCase(slug) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: slug }))
}
