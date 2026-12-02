function rendersMenuItemForTypeCreateMap(): Map<any, any> {
  const rendersMenuItemForTypeMap = new Map();

  rendersMenuItemForTypeMap.set('text', new Map());
  rendersMenuItemForTypeMap.get('text').set('*', () => import('../app/shared/menu/menu-item/text-menu-item.component').then(c => c.TextMenuItemComponent));
  rendersMenuItemForTypeMap.set('onclick', new Map());
  rendersMenuItemForTypeMap.get('onclick').set('*', () => import('../app/shared/menu/menu-item/onclick-menu-item.component').then(c => c.OnClickMenuItemComponent));
  rendersMenuItemForTypeMap.set('link', new Map());
  rendersMenuItemForTypeMap.get('link').set('*', () => import('../app/shared/menu/menu-item/link-menu-item.component').then(c => c.LinkMenuItemComponent));
  rendersMenuItemForTypeMap.set('external', new Map());
  rendersMenuItemForTypeMap.get('external').set('*', () => import('../app/shared/menu/menu-item/external-link-menu-item.component').then(c => c.ExternalLinkMenuItemComponent));

  return rendersMenuItemForTypeMap;
}

export const RENDERS_MENU_ITEM_FOR_TYPE_MAP = rendersMenuItemForTypeCreateMap();
