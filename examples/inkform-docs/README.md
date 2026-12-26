# inkform-docs

The framework's own documentation, served at
[framework.inkform.dev](https://framework.inkform.dev): an Astro site built with
[`@inkform/astro`](../../packages/astro) and its galley theme. It covers Getting
Started, a guide per content type, the CLI and API reference, and Framework vs.
Platform, and has a real `/blog` and `/changelog` about the framework itself.

For a Next.js site, see [`templates/`](../../templates).

---

## Run locally

```bash
npm install
npm run dev
# → http://localhost:4321
```

---

## Content structure

```
content/
  docs/
    docs.json                       # navigation, site name
    index.mdx                       # Introduction
    getting-started/
      index.mdx                     # landing page
      quickstart.mdx
      choosing-a-theme.mdx
      deploying.mdx
    guides/
      docs.mdx
      blog.mdx
      changelog.mdx
      widgets.mdx
      interactive.mdx               # comments, reactions, subscribe form
    reference/
      cli.mdx
      framework-api.mdx
    framework-vs-platform.mdx
  blog/                              # real posts about building the framework
  changelog/                         # real dated framework releases
```

### Adding pages

1. Create a `.mdx` file under `content/docs/`.
2. Add frontmatter: `title` and `description`.
3. Register the page in `docs.json` under the appropriate group.

No `openapi` tab is configured — the open-source framework has no REST API of
its own to document. (The hosted platform's own docs, at docs.inkform.dev,
point an `openapi` tab at the platform's real API.)

---

## Settings

[`astro.config.ts`](./astro.config.ts) holds them all: the site's address, fonts,
theme files, page actions, sitemap and robots.txt. There are no environment
variables. Fonts are downloaded at build time and served from the site.

---

## Deploy

`npm run build` writes plain files to `dist/`, so any static host works. Two
things need the host's help:

- `build.format: 'file'` writes `quickstart.html` for `/quickstart`. The host has
  to add the `.html`.
- `/api/mcp`, the docs' MCP server, isn't a file. Run `createMcpHandler` from
  `@inkform/framework/mcp` there, with `content/` in its working directory.
  Without it, remove `mcpUrl` from the config.

framework.inkform.dev runs on AWS: S3 and CloudFront for the files, a small Lambda for
`/api/mcp`. The Terraform is in Inkform's own repository.
