import { AdminNotifySearchResult } from '@dspace/core/coar-notify/notify-info/models/admin-notify-message-search-result.model';

function tabulatableObjectsComponentCreateMap(): Map<any, any> {
  const tabulatableObjectsComponentMap = new Map();

  tabulatableObjectsComponentMap.set(AdminNotifySearchResult, new Map());
  tabulatableObjectsComponentMap.get(AdminNotifySearchResult).set('table', new Map());
  tabulatableObjectsComponentMap.get(AdminNotifySearchResult).get('table').set('coarNotify', new Map());
  tabulatableObjectsComponentMap.get(AdminNotifySearchResult).get('table').get('coarNotify').set('*', () => import('../app/admin/admin-notify-dashboard/admin-notify-search-result/admin-notify-search-result.component').then(c => c.AdminNotifySearchResultComponent));

  return tabulatableObjectsComponentMap;
}

export const TABULATABLE_OBJECTS_COMPONENT_MAP = tabulatableObjectsComponentCreateMap();
