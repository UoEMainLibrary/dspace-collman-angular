function metadataRepresentationComponentCreateMap(): Map<any, any> {
  const metadataRepresentationComponentMap = new Map();

  metadataRepresentationComponentMap.set('Publication', new Map());
  metadataRepresentationComponentMap.get('Publication').set('plain_text', new Map());
  metadataRepresentationComponentMap.get('Publication').get('plain_text').set('*', new Map());
  metadataRepresentationComponentMap.get('Publication').get('plain_text').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/plain-text/plain-text-metadata-list-element.component').then(c => c.PlainTextMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Publication').set('authority_controlled', new Map());
  metadataRepresentationComponentMap.get('Publication').get('authority_controlled').set('*', new Map());
  metadataRepresentationComponentMap.get('Publication').get('authority_controlled').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/plain-text/plain-text-metadata-list-element.component').then(c => c.PlainTextMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Publication').set('item', new Map());
  metadataRepresentationComponentMap.get('Publication').get('item').set('*', new Map());
  metadataRepresentationComponentMap.get('Publication').get('item').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/item/item-metadata-list-element.component').then(c => c.ItemMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Publication').set('browse_link', new Map());
  metadataRepresentationComponentMap.get('Publication').get('browse_link').set('*', new Map());
  metadataRepresentationComponentMap.get('Publication').get('browse_link').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/browse-link/browse-link-metadata-list-element.component').then(c => c.BrowseLinkMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Publication').get('authority_controlled').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/authority-link/authority-link-metadata-list-element.component').then(c => c.AuthorityLinkMetadataListElementComponent));
  metadataRepresentationComponentMap.set('Person', new Map());
  metadataRepresentationComponentMap.get('Person').set('authority_controlled', new Map());
  metadataRepresentationComponentMap.get('Person').get('authority_controlled').set('*', new Map());
  metadataRepresentationComponentMap.get('Person').get('authority_controlled').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/authority-link/authority-link-metadata-list-element.component').then(c => c.AuthorityLinkMetadataListElementComponent));
  metadataRepresentationComponentMap.set('OrgUnit', new Map());
  metadataRepresentationComponentMap.get('OrgUnit').set('authority_controlled', new Map());
  metadataRepresentationComponentMap.get('OrgUnit').get('authority_controlled').set('*', new Map());
  metadataRepresentationComponentMap.get('OrgUnit').get('authority_controlled').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/authority-link/authority-link-metadata-list-element.component').then(c => c.AuthorityLinkMetadataListElementComponent));
  metadataRepresentationComponentMap.set('Project', new Map());
  metadataRepresentationComponentMap.get('Project').set('authority_controlled', new Map());
  metadataRepresentationComponentMap.get('Project').get('authority_controlled').set('*', new Map());
  metadataRepresentationComponentMap.get('Project').get('authority_controlled').get('*').set('*', () => import('../app/shared/object-list/metadata-representation-list-element/authority-link/authority-link-metadata-list-element.component').then(c => c.AuthorityLinkMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Publication').get('authority_controlled').get('*').set('*', () => import('../app/entity-groups/research-entities/metadata-representations/project/project-item-metadata-list-element.component').then(c => c.ProjectItemMetadataListElementComponent));
  metadataRepresentationComponentMap.get('Person').set('item', new Map());
  metadataRepresentationComponentMap.get('Person').get('item').set('*', new Map());
  metadataRepresentationComponentMap.get('Person').get('item').get('*').set('*', () => import('../app/entity-groups/research-entities/metadata-representations/person/person-item-metadata-list-element.component').then(c => c.PersonItemMetadataListElementComponent));
  metadataRepresentationComponentMap.get('OrgUnit').set('item', new Map());
  metadataRepresentationComponentMap.get('OrgUnit').get('item').set('*', new Map());
  metadataRepresentationComponentMap.get('OrgUnit').get('item').get('*').set('*', () => import('../app/entity-groups/research-entities/metadata-representations/org-unit/org-unit-item-metadata-list-element.component').then(c => c.OrgUnitItemMetadataListElementComponent));

  return metadataRepresentationComponentMap;
}

export const METADATA_REPRESENTATION_COMPONENT_MAP = metadataRepresentationComponentCreateMap();
