function renderAuthMethodForCreateMap(): Map<any, any> {
  const renderAuthMethodForMap = new Map();

  renderAuthMethodForMap.set('password', new Map());
  renderAuthMethodForMap.get('password').set('*', () => import('../app/shared/log-in/methods/password/log-in-password.component').then(c => c.LogInPasswordComponent));
  renderAuthMethodForMap.set('shibboleth', new Map());
  renderAuthMethodForMap.get('shibboleth').set('*', () => import('../app/shared/log-in/methods/log-in-external-provider/log-in-external-provider.component').then(c => c.LogInExternalProviderComponent));
  renderAuthMethodForMap.set('oidc', new Map());
  renderAuthMethodForMap.get('oidc').set('*', () => import('../app/shared/log-in/methods/log-in-external-provider/log-in-external-provider.component').then(c => c.LogInExternalProviderComponent));
  renderAuthMethodForMap.set('orcid', new Map());
  renderAuthMethodForMap.get('orcid').set('*', () => import('../app/shared/log-in/methods/log-in-external-provider/log-in-external-provider.component').then(c => c.LogInExternalProviderComponent));
  renderAuthMethodForMap.set('saml', new Map());
  renderAuthMethodForMap.get('saml').set('*', () => import('../app/shared/log-in/methods/log-in-external-provider/log-in-external-provider.component').then(c => c.LogInExternalProviderComponent));

  return renderAuthMethodForMap;
}

export const RENDER_AUTH_METHOD_FOR_MAP = renderAuthMethodForCreateMap();
