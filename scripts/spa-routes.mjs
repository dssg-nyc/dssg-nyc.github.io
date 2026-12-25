import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

// GitHub Pages serves files, not routes: give every route its own index.html
// so direct visits and refreshes work with BrowserRouter.
const dist = new URL('../dist/', import.meta.url);
const index = new URL('index.html', dist);
const posts = JSON.parse(await readFile(new URL('../src/data/blogs.json', import.meta.url), 'utf8'));
const routes = ['apply', 'past-projects', 'impact-stories', 'portfolio', 'events', 'blog', 'diplomats', 'privacy', 'cookies', 'ai-policy', ...posts.map((post) => `blog/${post.id}`)];

for (const route of routes) {
  await mkdir(new URL(`${route}/`, dist), { recursive: true });
  await copyFile(index, new URL(`${route}/index.html`, dist));
}
await copyFile(index, new URL('404.html', dist));

// The homepage is the grant page: give it its title and description in the
// first HTML response. data-rh lets react-helmet-async replace the tag.
const html = await readFile(index, 'utf8');
const grantHtml = html
  .replace(/<title>[^<]*<\/title>/, '<title>Nonprofit Technology Grant: Data &amp; AI Tools | NYC-DSSG</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta data-rh="true" name="description" content="A technology grant for U.S. nonprofits: up to $$5,000 in pro bono services, not cash. We build one dashboard, data workflow or AI tool with your team." />');
await mkdir(new URL('nonprofit-technology-grant/', dist), { recursive: true });
await writeFile(new URL('nonprofit-technology-grant/index.html', dist), grantHtml);
await writeFile(index, grantHtml);
