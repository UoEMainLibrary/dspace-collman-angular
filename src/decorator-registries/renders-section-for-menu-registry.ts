function rendersSectionForMenuCreateMap(): Map<any, any> {
  const rendersSectionForMenuMap = new Map();

  rendersSectionForMenuMap.set('public', new Map());
  rendersSectionForMenuMap.get('public').set(true, new Map());
  rendersSectionForMenuMap.get('public').get(true).set('custom', () => import('../themes/custom/app/navbar/expandable-navbar-section/expandable-navbar-section.component').then(c => c.ExpandableNavbarSectionComponent));
  rendersSectionForMenuMap.set('dso-edit', new Map());
  rendersSectionForMenuMap.get('dso-edit').set(false, new Map());
  rendersSectionForMenuMap.get('dso-edit').get(false).set('*', () => import('../app/shared/dso-page/dso-edit-menu/dso-edit-menu-section/dso-edit-menu-section.component').then(c => c.DsoEditMenuSectionComponent));
  rendersSectionForMenuMap.get('dso-edit').set(true, new Map());
  rendersSectionForMenuMap.get('dso-edit').get(true).set('*', () => import('../app/shared/dso-page/dso-edit-menu/dso-edit-expandable-menu-section/dso-edit-menu-expandable-section.component').then(c => c.DsoEditMenuExpandableSectionComponent));
  rendersSectionForMenuMap.get('public').set(false, new Map());
  rendersSectionForMenuMap.get('public').get(false).set('*', () => import('../app/navbar/navbar-section/navbar-section.component').then(c => c.NavbarSectionComponent));
  rendersSectionForMenuMap.get('public').get(true).set('*', () => import('../app/navbar/expandable-navbar-section/expandable-navbar-section.component').then(c => c.ExpandableNavbarSectionComponent));
  rendersSectionForMenuMap.set('admin-sidebar', new Map());
  rendersSectionForMenuMap.get('admin-sidebar').set(true, new Map());
  rendersSectionForMenuMap.get('admin-sidebar').get(true).set('*', () => import('../app/admin/admin-sidebar/expandable-admin-sidebar-section/expandable-admin-sidebar-section.component').then(c => c.ExpandableAdminSidebarSectionComponent));
  rendersSectionForMenuMap.get('admin-sidebar').set(false, new Map());
  rendersSectionForMenuMap.get('admin-sidebar').get(false).set('*', () => import('../app/admin/admin-sidebar/admin-sidebar-section/admin-sidebar-section.component').then(c => c.AdminSidebarSectionComponent));

  return rendersSectionForMenuMap;
}

export const RENDERS_SECTION_FOR_MENU_MAP = rendersSectionForMenuCreateMap();
