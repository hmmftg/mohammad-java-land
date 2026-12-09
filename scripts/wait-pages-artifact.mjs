import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

/** Bounded readiness check, never creates a deployment or uploads a duplicate. */
export async function waitForPagesArtifact({
  repository, runId, artifactId, artifactName, token, apiURL = 'https://api.github.com',
  fetchImpl = fetch, pause = sleep, attempts = 12, intervalMs = 5000
}) {
  if (!repository || !/^\d+$/.test(String(runId)) || !/^\d+$/.test(String(artifactId)) || !artifactName || !token) {
    throw new Error('Missing or invalid Pages artifact readiness inputs');
  }
  const url = new URL(apiURL.replace(/\/$/, '') + '/repos/' + repository + '/actions/runs/' + runId + '/artifacts');
  url.searchParams.set('name', artifactName);
  url.searchParams.set('per_page', '100');
  let last = 'not listed';
  for (let i = 0; i < attempts; i++) {
    let response;
    try {
      response = await fetchImpl(url, {
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token },
        signal: AbortSignal.timeout(10000)
      });
    } catch (error) {
      last = 'artifact listing transport error: ' + error.name;
    }
    if (response?.ok) {
      const result = await response.json();
      if (!Array.isArray(result.artifacts)) throw new Error('Unexpected artifact listing response');
      const matches = result.artifacts.filter(a => a.name === artifactName && !a.expired);
      if (matches.length > 1) throw new Error('Ambiguous active Pages artifact name: ' + artifactName);
      if (matches.length === 1 && String(matches[0].id) === String(artifactId)) {
        return matches[0];
      }
      last = 'expected artifact ID not yet listed';
    } else if (response) {
      if (![404,429,500,502,503,504].includes(response.status)) throw new Error('Artifact listing failed: HTTP ' + response.status);
      last = 'HTTP ' + response.status;
    }
    if (i + 1 < attempts) await pause(intervalMs);
  }
  throw new Error('Pages artifact not ready after ' + attempts + ' checks: ' + artifactName + ' (' + last + ')');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const artifact = await waitForPagesArtifact({
    repository: process.env.GITHUB_REPOSITORY, runId: process.env.GITHUB_RUN_ID,
    artifactId: process.env.PAGES_ARTIFACT_ID, artifactName: process.env.PAGES_ARTIFACT_NAME,
    token: process.env.GH_TOKEN, apiURL: process.env.GITHUB_API_URL
  });
  console.log('Verified Pages artifact ' + artifact.name + ' ID ' + artifact.id);
}
