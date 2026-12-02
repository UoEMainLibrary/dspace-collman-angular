function renderSearchLabelForCreateMap(): Map<any, any> {
  const renderSearchLabelForMap = new Map();

  renderSearchLabelForMap.set('range', new Map());
  renderSearchLabelForMap.get('range').set('*', () => import('../app/shared/search/search-labels/search-label-range/search-label-range.component').then(c => c.SearchLabelRangeComponent));
  renderSearchLabelForMap.set('*', new Map());
  renderSearchLabelForMap.get('*').set('*', () => import('../app/shared/search/search-labels/search-label/search-label.component').then(c => c.SearchLabelComponent));

  return renderSearchLabelForMap;
}

export const RENDER_SEARCH_LABEL_FOR_MAP = renderSearchLabelForCreateMap();
