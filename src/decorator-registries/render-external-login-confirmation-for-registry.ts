function renderExternalLoginConfirmationForCreateMap(): Map<any, any> {
  const renderExternalLoginConfirmationForMap = new Map();

  renderExternalLoginConfirmationForMap.set('ORCID', new Map());
  renderExternalLoginConfirmationForMap.get('ORCID').set('*', () => import('../app/external-log-in/registration-types/orcid-confirmation/orcid-confirmation.component').then(c => c.OrcidConfirmationComponent));

  return renderExternalLoginConfirmationForMap;
}

export const RENDER_EXTERNAL_LOGIN_CONFIRMATION_FOR_MAP = renderExternalLoginConfirmationForCreateMap();
