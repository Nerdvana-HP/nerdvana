// Only reviewed, production-ready pages are eligible for indexing.
// Add a route here when its content is ready for search.
const indexablePaths = new Set([
  '/',
  '/about/',
  '/contact/',
  '/after-school-stem/',
  '/summer-stem/',
  '/engineering-residencies/',
  '/pre-ets-workforce-programs/',
  '/programs/',
  '/solutions/',
  '/solutions/district-partnerships/',
  '/solutions/ace-expanded-learning/',
  '/solutions/cte-stem-innovation/',
  '/solutions/charter-networks/',
  '/solutions/independent-schools/',
  '/impact/',
  '/impact/donna-isd-summer-stem/',
  '/impact/discovery-montessori-stem/',
]);

/** @param {string} pathname */
export function isIndexablePath(pathname) {
  const normalized = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`;
  return indexablePaths.has(normalized);
}
