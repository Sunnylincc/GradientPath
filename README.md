# GradientPath

**Master machine learning as a connected system.**

GradientPath is a prerequisite-aware knowledge map for mastering machine learning, deep learning, and large language models. It is a static Astro website, an open structured JSON dataset, and an interactive Cytoscape knowledge graph.

![GradientPath screenshot placeholder](public/og-image.svg)

## Dataset statistics

Generated from `data/manifest.json`: 60 topics, 81 prerequisite edges, 6 domains, and 5 learning paths.

## Features

- Static-first Astro, TypeScript, React islands, Tailwind CSS, MDX, KaTeX, Shiki, Pagefind, Zod, and Cytoscape.js.
- Six top-level knowledge domains and curated learning paths.
- Acyclic prerequisite graph with meaningful dependency reasons.
- Validated reusable data in `data/` with JSON Schema in `schema/`.
- Cloudflare Pages-ready: build command `npm run build`, output directory `dist`, Node current LTS.

## Development

```bash
npm install
npm run dev
npm run validate
npm run check
```

## Repository structure

`data/` contains structured topics, dependencies, domains, paths, and manifest. `content/` contains MDX lessons. `scripts/` validates data and builds generated graph payloads. `src/` contains the Astro site.

## Data model examples

A topic stores metadata and points to MDX content. A dependency stores `topicId`, `prerequisiteId`, `strength`, and a technical reason. Learning paths order topic IDs for a guided route.

## Adding content

1. Add topic metadata to `data/topics.json`.
2. Add the corresponding MDX file under `content/` with matching `topicId` frontmatter.
3. Add prerequisite edges to `data/dependencies.json`.
4. Optionally add the topic to `data/learning-paths.json`.
5. Run `npm run build:manifest && npm run validate`.

## Deployment

Cloudflare Pages settings: build command `npm run build`, output directory `dist`, Node version current stable LTS. No Workers, database, secrets, or backend services are required.

## Roadmap

- Richer article coverage for every topic.
- Contributor review rubrics for prerequisites.
- Optional personalized path recommendations derived from graph structure.

## License and citation

Code is licensed under Apache License 2.0. Content licensing may be separated later if a corresponding license is added. Cite this project using `CITATION.cff`.
