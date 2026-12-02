function renderFacetForCreateMap(): Map<any, any> {
  const renderFacetForMap = new Map();

  renderFacetForMap.set('text', new Map());
  renderFacetForMap.get('text').set('*', () => import('../app/shared/search/search-filters/search-filter/search-text-filter/search-text-filter.component').then(c => c.SearchTextFilterComponent));
  renderFacetForMap.set('date', new Map());
  renderFacetForMap.get('date').set('*', () => import('../app/shared/search/search-filters/search-filter/search-range-filter/search-range-filter.component').then(c => c.SearchRangeFilterComponent));
  renderFacetForMap.set('hierarchical', new Map());
  renderFacetForMap.get('hierarchical').set('*', () => import('../app/shared/search/search-filters/search-filter/search-hierarchy-filter/search-hierarchy-filter.component').then(c => c.SearchHierarchyFilterComponent));
  renderFacetForMap.set('standard', new Map());
  renderFacetForMap.get('standard').set('*', () => import('../app/shared/search/search-filters/search-filter/search-boolean-filter/search-boolean-filter.component').then(c => c.SearchBooleanFilterComponent));
  renderFacetForMap.set('authority', new Map());
  renderFacetForMap.get('authority').set('*', () => import('../app/shared/search/search-filters/search-filter/search-authority-filter/search-authority-filter.component').then(c => c.SearchAuthorityFilterComponent));

  return renderFacetForMap;
}

export const RENDER_FACET_FOR_MAP = renderFacetForCreateMap();
