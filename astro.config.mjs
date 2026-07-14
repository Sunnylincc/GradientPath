import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
export default defineConfig({ site:'https://gradient-path.dev', integrations:[react(), mdx({remarkPlugins:[remarkMath], rehypePlugins:[rehypeKatex]}), sitemap()], vite:{plugins:[tailwindcss()]}, markdown:{shikiConfig:{theme:'github-dark'}} });
