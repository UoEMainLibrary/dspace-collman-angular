function editMetadataValueFieldComponentCreateMap(): Map<any, any> {
  const editMetadataValueFieldComponentMap = new Map();

  editMetadataValueFieldComponentMap.set('PLAIN_TEXT', new Map());
  editMetadataValueFieldComponentMap.get('PLAIN_TEXT').set('*', new Map());
  editMetadataValueFieldComponentMap.get('PLAIN_TEXT').get('*').set('*', () => import('../app/dso-shared/dso-edit-metadata/dso-edit-metadata-value-field/dso-edit-metadata-text-field/dso-edit-metadata-text-field.component').then(c => c.DsoEditMetadataTextFieldComponent));
  editMetadataValueFieldComponentMap.set('ENTITY_TYPE', new Map());
  editMetadataValueFieldComponentMap.get('ENTITY_TYPE').set('*', new Map());
  editMetadataValueFieldComponentMap.get('ENTITY_TYPE').get('*').set('*', () => import('../app/dso-shared/dso-edit-metadata/dso-edit-metadata-value-field/dso-edit-metadata-entity-field/dso-edit-metadata-entity-field.component').then(c => c.DsoEditMetadataEntityFieldComponent));
  editMetadataValueFieldComponentMap.set('AUTHORITY', new Map());
  editMetadataValueFieldComponentMap.get('AUTHORITY').set('*', new Map());
  editMetadataValueFieldComponentMap.get('AUTHORITY').get('*').set('*', () => import('../app/dso-shared/dso-edit-metadata/dso-edit-metadata-value-field/dso-edit-metadata-authority-field/dso-edit-metadata-authority-field.component').then(c => c.DsoEditMetadataAuthorityFieldComponent));

  return editMetadataValueFieldComponentMap;
}

export const EDIT_METADATA_VALUE_FIELD_COMPONENT_MAP = editMetadataValueFieldComponentCreateMap();
