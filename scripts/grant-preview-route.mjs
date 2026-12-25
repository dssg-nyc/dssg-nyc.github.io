import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

// Clean deep links for the preview's BrowserRouter on GitHub Pages.
// Keep the live site's default HashRouter and routes unchanged.
if (process.env.VITE_GRANT_REVIEW_MODE === 'true') {
  const index = new URL('../dist/index.html', import.meta.url);
  for (const route of ['nonprofit-technology-grant', 'apply', 'past-projects', 'impact-stories', 'portfolio', 'events', 'privacy', 'cookies', 'ai-policy']) {
    await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
    await copyFile(index, new URL(`../dist/${route}/index.html`, import.meta.url));
  }
  await copyFile(index, new URL('../dist/404.html', import.meta.url));

  // Give the grant page its own title and description in the first HTML
  // response. data-rh lets react-helmet-async replace the tag, not add a second.
  const html = await readFile(index, 'utf8');
  const grantHtml = html
    .replace(/<title>[^<]*<\/title>/, '<title>Nonprofit Technology Grant: Data &amp; AI Tools | NYC-DSSG</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta data-rh="true" name="description" content="A technology grant for U.S. nonprofits: up to $$5,000 in pro bono services, not cash. We build one dashboard, data workflow or AI tool with your team." /><meta data-rh="true" name="robots" content="noindex, nofollow" />');
  await writeFile(new URL('../dist/nonprofit-technology-grant/index.html', import.meta.url), grantHtml);
}
