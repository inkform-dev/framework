import inkform from '@inkform/astro';
import { defineConfig, fontProviders } from 'astro/config';

// pokeapi.inkform.dev: the whole site is this folder's docs, built to static files.
// `build.format: 'file'` writes quickstart.html for /quickstart. /api/mcp is
// the one address that isn't a file: the host in front of the site sends it to
// `createMcpHandler` from `@inkform/framework/mcp`.
export default defineConfig({
  site: 'https://pokeapi.inkform.dev',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Downloaded at build time and served from this site.
  fonts: [
    { provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-sans', weights: ['100 900'], styles: ['normal'], subsets: ['latin'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'Newsreader', cssVariable: '--font-heading', weights: ['500 700'], styles: ['normal'], subsets: ['latin'], fallbacks: ['Georgia', 'serif'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-mono', weights: ['100 800'], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
  ],
  integrations: [
    inkform({
      base: '/',
      contentRoot: './content',
      customCss: ['./src/styles/pokedex.css', './src/styles/fonts.css'],
      head: './src/components/Head.astro',
      pageActions: { mcpUrl: '/api/mcp', mcpName: 'pokeapi-docs' },
      sitemap: true,
      robotsTxt: true,
    }),
  ],
});
