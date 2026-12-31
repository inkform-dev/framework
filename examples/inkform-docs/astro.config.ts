import inkform from '@inkform/astro';
import { defineConfig, fontProviders } from 'astro/config';

// framework.inkform.dev: the whole site is this folder's docs, built to static files.
// `build.format: 'file'` writes quickstart.html for /quickstart. /api/mcp is
// the one address that isn't a file: the host in front of the site sends it to
// `createMcpHandler` from `@inkform/framework/mcp`.
export default defineConfig({
  site: 'https://framework.inkform.dev',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Downloaded at build time and served from this site.
  fonts: [
    { provider: fontProviders.fontshare(), name: 'General Sans', cssVariable: '--font-sans', weights: [400, 500, 600, 700], styles: ['normal'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'Newsreader', cssVariable: '--font-heading', weights: ['200 800'], styles: ['normal', 'italic'], subsets: ['latin'], fallbacks: ['Georgia', 'serif'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-mono', weights: ['100 800'], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
  ],
  integrations: [
    inkform({
      base: '/',
      contentRoot: './content',
      customCss: ['./src/styles/fonts.css'],
      mermaid: true,
      head: './src/components/Head.astro',
      pageActions: { mcpUrl: '/api/mcp', mcpName: 'inkform-docs' },
      sitemap: true,
      robotsTxt: true,
    }),
  ],
});
