// @ts-check
import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import expressiveCode from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import math from 'remark-math';
import katex from 'rehype-katex';

// Give GFM's disabled checkboxes the same labels as the visible list items.
function labelTasks() {
  function visit(node) {
    if (node.tagName === 'li' && node.children[0]?.tagName === 'input') {
      const [input, ...label] = node.children;
      input.properties.ariaLabel = label.map(part => part.value ?? '').join('').trim();
    }
    node.children?.forEach(visit);
  }
  return visit;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://m-durrani.com',
  markdown: { processor: unified({ remarkPlugins: [math], rehypePlugins: [katex, labelTasks] }) },
  integrations: [expressiveCode({
    themes: ['github-dark'], plugins: [pluginLineNumbers()],
    styleOverrides: { codeBackground: '#191510', borderColor: '#443629', borderRadius: '2px',
      codeFontFamily: '"Courier New", monospace', codeFontSize: '14px',
      lineNumbers: { foreground: '#bfae9b', highlightForeground: '#f2b66d' },
      textMarkers: { markBackground: '#473421', markBorderColor: '#f2b66d', insBackground: '#293226', delBackground: '#402822' },
      frames: { editorActiveTabBackground: '#30251c', editorActiveTabIndicatorTopColor: '#f2b66d', editorTabBarBackground: '#241c16' } }
  }), mdx(), {
    name: 'cloudflare-legacy-blog-redirects',
    hooks: {
      async 'astro:build:done'({ dir, pages }) {
        // The blog route only builds redirects for published writing.
        const redirects = [];
        for (const { pathname } of pages) {
          const legacy = pathname.match(/^\/?blog\/([^/]+)\/?$/);
          if (!legacy) continue;

          const [, id] = legacy;
          const target = `/writing/${id}/`;
          redirects.push(`/blog/${id} ${target} 301`, `/blog/${id}/ ${target} 301`);
        }
        if (redirects.length) {
          await writeFile(new URL('_redirects', dir), `${redirects.join('\n')}\n`);
        }
      },
    },
  }],
});
