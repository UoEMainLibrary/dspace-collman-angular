import { AdminNotifyMessage } from '../app/core/coar-notify/notify-info/models/admin-notify-message.model';
import { Collection } from '../app/core/shared/collection.model';
import { Community } from '../app/core/shared/community.model';
import { Item } from '../app/core/shared/item.model';
import { WorkflowItem } from '../app/core/submission/models/workflowitem.model';
import { WorkspaceItem } from '../app/core/submission/models/workspaceitem.model';
import { ClaimedTask } from '../app/core/tasks/models/claimed-task-object.model';
import { PoolTask } from '../app/core/tasks/models/pool-task-object.model';

function searchResultForCreateMap(): Map<any, any> {
  const searchResultForMap = new Map();

  searchResultForMap.set(WorkspaceItem, () => import('../app/core/shared/object-collection/workspace-item-search-result.model').then(c => c.WorkspaceItemSearchResult));
  searchResultForMap.set(WorkflowItem, () => import('../app/core/shared/object-collection/workflow-item-search-result.model').then(c => c.WorkflowItemSearchResult));
  searchResultForMap.set(PoolTask, () => import('../app/core/shared/object-collection/pool-task-search-result.model').then(c => c.PoolTaskSearchResult));
  searchResultForMap.set(Item, () => import('../app/core/shared/object-collection/item-search-result.model').then(c => c.ItemSearchResult));
  searchResultForMap.set(Community, () => import('../app/core/shared/object-collection/community-search-result.model').then(c => c.CommunitySearchResult));
  searchResultForMap.set(Collection, () => import('../app/core/shared/object-collection/collection-search-result.model').then(c => c.CollectionSearchResult));
  searchResultForMap.set(ClaimedTask, () => import('../app/core/shared/object-collection/claimed-task-search-result.model').then(c => c.ClaimedTaskSearchResult));
  searchResultForMap.set(AdminNotifyMessage, () => import('../app/core/coar-notify/notify-info/models/admin-notify-message-search-result.model').then(c => c.AdminNotifySearchResult));

  return searchResultForMap;
}

export const SEARCH_RESULT_FOR_MAP = searchResultForCreateMap();
