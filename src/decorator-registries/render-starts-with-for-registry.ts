function renderStartsWithForCreateMap(): Map<any, any> {
  const renderStartsWithForMap = new Map();

  renderStartsWithForMap.set('Text', new Map());
  renderStartsWithForMap.get('Text').set('*', () => import('../app/shared/starts-with/text/starts-with-text.component').then(c => c.StartsWithTextComponent));
  renderStartsWithForMap.set('Date', new Map());
  renderStartsWithForMap.get('Date').set('*', () => import('../app/shared/starts-with/date/starts-with-date.component').then(c => c.StartsWithDateComponent));

  return renderStartsWithForMap;
}

export const RENDER_STARTS_WITH_FOR_MAP = renderStartsWithForCreateMap();
