function renderSectionForCreateMap(): Map<any, any> {
  const renderSectionForMap = new Map();

  renderSectionForMap.set('upload', new Map());
  renderSectionForMap.get('upload').set('*', () => import('../app/submission/sections/upload/section-upload.component').then(c => c.SubmissionSectionUploadComponent));
  renderSectionForMap.set('coarnotify', new Map());
  renderSectionForMap.get('coarnotify').set('*', () => import('../app/submission/sections/section-coar-notify/section-coar-notify.component').then(c => c.SubmissionSectionCoarNotifyComponent));
  renderSectionForMap.set('opfPolicy', new Map());
  renderSectionForMap.get('opfPolicy').set('*', () => import('../app/submission/sections/opf-policies/section-opf-policies.component').then(c => c.SubmissionSectionJiscOpfPoliciesComponent));
  renderSectionForMap.set('license', new Map());
  renderSectionForMap.get('license').set('*', () => import('../app/submission/sections/license/section-license.component').then(c => c.SubmissionSectionLicenseComponent));
  renderSectionForMap.set('identifiers', new Map());
  renderSectionForMap.get('identifiers').set('*', () => import('../app/submission/sections/identifiers/section-identifiers.component').then(c => c.SubmissionSectionIdentifiersComponent));
  renderSectionForMap.set('submission-form', new Map());
  renderSectionForMap.get('submission-form').set('*', () => import('../app/submission/sections/form/section-form.component').then(c => c.SubmissionSectionFormComponent));
  renderSectionForMap.set('duplicates', new Map());
  renderSectionForMap.get('duplicates').set('*', () => import('../app/submission/sections/duplicates/section-duplicates.component').then(c => c.SubmissionSectionDuplicatesComponent));
  renderSectionForMap.set('custom-url', new Map());
  renderSectionForMap.get('custom-url').set('*', () => import('../app/submission/sections/custom-url/submission-section-custom-url.component').then(c => c.SubmissionSectionCustomUrlComponent));
  renderSectionForMap.set('cclicense', new Map());
  renderSectionForMap.get('cclicense').set('*', () => import('../app/submission/sections/cc-license/submission-section-cc-licenses.component').then(c => c.SubmissionSectionCcLicensesComponent));
  renderSectionForMap.set('accessCondition', new Map());
  renderSectionForMap.get('accessCondition').set('*', () => import('../app/submission/sections/accesses/section-accesses.component').then(c => c.SubmissionSectionAccessesComponent));

  return renderSectionForMap;
}

export const RENDER_SECTION_FOR_MAP = renderSectionForCreateMap();
