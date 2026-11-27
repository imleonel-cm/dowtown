const commercialOrigin = 'https://downtownescrow.net';

/**
 * Fail closed: only an explicitly authorized commercial production build may
 * omit noindex. Local builds and GitHub Pages remain non-indexable.
 */
export function robotsDirective(site: URL | undefined): string | undefined {
  const isGithubPages = process.env.GITHUB_PAGES_PREVIEW === 'true';
  const isCommercialDeployment = process.env.DOWNTOWN_DEPLOYMENT_ENV === 'commercial-production';
  const isExplicitlyAuthorized = process.env.PUBLIC_SITE_INDEXING_ENABLED === 'true';
  const hasCommercialCanonical = site?.origin === commercialOrigin;

  return !isGithubPages && isCommercialDeployment && isExplicitlyAuthorized && hasCommercialCanonical
    ? undefined
    : 'noindex, nofollow';
}
