function rendersBrowseByCreateMap(): Map<any, any> {
  const rendersBrowseByMap = new Map();

  rendersBrowseByMap.set('title', new Map());
  rendersBrowseByMap.get('title').set('*', new Map());
  rendersBrowseByMap.get('title').get('*').set('*', () => import('../app/browse-by/browse-by-title/browse-by-title.component').then(c => c.BrowseByTitleComponent));
  rendersBrowseByMap.set('hierarchy', new Map());
  rendersBrowseByMap.get('hierarchy').set('*', new Map());
  rendersBrowseByMap.get('hierarchy').get('*').set('*', () => import('../app/browse-by/browse-by-taxonomy/browse-by-taxonomy.component').then(c => c.BrowseByTaxonomyComponent));
  rendersBrowseByMap.set('text', new Map());
  rendersBrowseByMap.get('text').set('*', new Map());
  rendersBrowseByMap.get('text').get('*').set('*', () => import('../app/browse-by/browse-by-metadata/browse-by-metadata.component').then(c => c.BrowseByMetadataComponent));
  rendersBrowseByMap.set('date', new Map());
  rendersBrowseByMap.get('date').set('*', new Map());
  rendersBrowseByMap.get('date').get('*').set('*', () => import('../app/browse-by/browse-by-date/browse-by-date.component').then(c => c.BrowseByDateComponent));

  return rendersBrowseByMap;
}

export const RENDERS_BROWSE_BY_MAP = rendersBrowseByCreateMap();
