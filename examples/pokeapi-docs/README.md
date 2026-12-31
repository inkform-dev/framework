# PokéAPI Docs

Community documentation for [PokéAPI](https://pokeapi.co) — the free, open RESTful API for Pokémon data. Served at [pokeapi.inkform.dev](https://pokeapi.inkform.dev): an Astro site built with [`@inkform/astro`](../../packages/astro), in Pokédex red (`src/styles/pokedex.css`).

---

## Run locally

```bash
npm install
npm run dev
# → http://localhost:4321
```

---

## Content structure

All documentation lives in `content/docs/`.

```
content/docs/
  docs.json          # navigation, site name, tabs
  openapi.json       # OpenAPI 3.1 spec (drives the API Reference tab)
  index.mdx          # Introduction
  quickstart.mdx     # Quickstart guide
  fair-use.mdx       # Fair Use Policy
  concepts/
    resources.mdx    # Resources & Endpoints
    pagination.mdx   # Pagination
    resource-lists.mdx
    patterns.mdx     # Common Patterns
  resources/
    pokemon.mdx      # Pokémon resource
    types.mdx        # Types resource
    moves.mdx        # Moves resource
    abilities.mdx    # Abilities resource
    evolution.mdx    # Evolution Chain resource
```

### Adding pages

1. Create a `.mdx` file under `content/docs/`.
2. Add frontmatter: `title` and `description`.
3. Register the page in `docs.json` under the appropriate tab/group.

### API Reference

The API Reference tab is auto-generated from `content/docs/openapi.json`.
Replace or extend the spec to add new endpoint pages.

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

pokeapi.inkform.dev runs on AWS: S3 and CloudFront for the files, a small Lambda for
`/api/mcp`. The Terraform is in Inkform's own repository.
