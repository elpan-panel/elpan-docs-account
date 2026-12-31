/*
 * This file is part of Elpan software.
 *
 * (c) PT Elpan Solusi Digital <https://elpan.io>
 *
 * For the full copyright and license information, please view the LICENSE file
 * that was distributed with this source code.
 */

// The documentation is a standalone Starlight site: `npm run build` writes it
// into build/, to serve from any web server at any path. Where it is served
// and how it looks come from outside this file:
//
//   DOCS_SITE   the origin it is served from (https://docs.example.com);
//               optional, used for canonical URLs and the sitemap
//   DOCS_BASE   the path it is served at (default /)
//   DOCS_BRAND  a brand directory to use instead of src/brand/ (README.md,
//               "White-labeling")

import {defineConfig} from 'astro/config';
import {satteri} from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {codeWrap} from './src/plugins/code-wrap.mjs';
import {docLinks} from './src/plugins/doc-links.mjs';
import {mermaidBlocks} from './src/plugins/mermaid.mjs';
import {sidebar} from './src/plugins/sidebar.mjs';
import {siteTheme} from './theme/brand-theme.mjs';
import {screenClasses, screenPairs} from './theme/screen-images.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.join(root, 'src/content/docs');
const brandDir = path.resolve(root, process.env.DOCS_BRAND || 'src/brand');
const brand = (await import(pathToFileURL(path.join(brandDir, 'brand.mjs')).href)).default;
const base = ('/' + (process.env.DOCS_BASE || '/').replace(/^\/+|\/+$/g, '') + '/').replace(/^\/\/$/, '/');
// What brand.mjs leaves out comes from the brand's theme.json (README.md).
const theme = await siteTheme({brandDir, brand, set: 'Account owner docs', base});

// A brand's paths are relative to its directory.
const fromBrand = (p) => (p ? path.join(brandDir, p) : p);
const logo = !brand.logo ? theme.logo : {
  ...brand.logo,
  ...(brand.logo.src && {src: fromBrand(brand.logo.src)}),
  ...(brand.logo.light && {light: fromBrand(brand.logo.light), dark: fromBrand(brand.logo.dark)}),
};
const brandComponents = Object.fromEntries(
  Object.entries(brand.components ?? {}).map(([name, file]) => [name, fromBrand(file)]),
);

export default defineConfig({
  site: process.env.DOCS_SITE || undefined,
  base,
  outDir: './build',
  // The brand's public/ holds the favicon and anything else it serves as is.
  publicDir: path.join(brandDir, 'public'),
  trailingSlash: 'ignore',
  build: {format: 'directory'},
  // Pages that moved: the old path, and where it is now.
  redirects: {
    '/account': `${base}`,
    '/account/move-your-account': `${base}migration/move-your-account/`,
    '/account/settings': `${base}`,
    '/account/tags-and-search': `${base}`,
    '/account/when-your-account-is-held': `${base}migration/when-your-account-is-held/`,
    '/domains-and-services/moving-domains': `${base}migration/`,
    '/domains-and-services/moving-domains/approve-a-move': `${base}migration/approve-a-move/`,
    '/domains-and-services/moving-domains/elpan-migrate': `${base}migration/elpan-migrate/`,
    '/domains-and-services/moving-domains/export-a-domain-to-a-file': `${base}migration/export-a-domain-to-a-file/`,
    '/domains-and-services/moving-domains/import-a-cpanel-account': `${base}migration/import-a-cpanel-account/`,
    '/domains-and-services/moving-domains/inactive-and-unavailable-domains': `${base}migration/inactive-and-unavailable-domains/`,
    '/domains-and-services/moving-domains/move-a-domain': `${base}migration/move-a-domain/`,
    '/domains-and-services/moving-domains/to-another-server': `${base}migration/to-another-server/`,
    '/account-and-automation': `${base}`,
    '/account-and-automation/about-this-server': `${base}`,
    '/account-and-automation/account-activity': `${base}password-and-security/account-activity/`,
    '/account-and-automation/api': `${base}integrations/api/`,
    '/account-and-automation/devices': `${base}password-and-security/devices/`,
    '/account-and-automation/move-your-account': `${base}migration/move-your-account/`,
    '/account-and-automation/second-steps': `${base}password-and-security/second-steps/`,
    '/account-and-automation/security': `${base}password-and-security/`,
    '/account-and-automation/settings': `${base}`,
    '/account-and-automation/settings-and-appearance': `${base}`,
    '/account-and-automation/tags-and-search': `${base}`,
    '/account-and-automation/webhook-receivers': `${base}integrations/webhook-receivers/`,
    '/account-and-automation/webhooks': `${base}integrations/webhooks/`,
    '/account-and-automation/when-you-cannot-sign-in': `${base}password-and-security/when-you-cannot-sign-in/`,
    '/account-and-automation/when-your-account-is-held': `${base}migration/when-your-account-is-held/`,
    '/third-party-integrations': `${base}integrations/third-party-integrations/`,
    '/third-party-integrations/microsoft-365-hybrid': `${base}integrations/microsoft-365-hybrid/`,
    '/development/git-server': `${base}git/git-server/`,
    '/web-hosting/containers': `${base}containers/`,
    '/web-hosting/deploy-from-git': `${base}git/deploy-from-git/`,
    '/web-hosting/deployment-builds': `${base}git/deployment-builds/`,
    '/web-hosting/forge-connections': `${base}git/forge-connections/`,
    '/web-hosting/pull-request-previews': `${base}git/pull-request-previews/`,
    '/web-hosting/push-to-the-server': `${base}git/push-to-the-server/`,
  },
  markdown: {
    processor: satteri({
      mdastPlugins: [screenPairs()],
      hastPlugins: [
        docLinks({base, contentDir, docSets: brand.docSets ?? {}}),
        mermaidBlocks(),
        codeWrap(),
        screenClasses(),
      ],
    }),
  },
  integrations: [
    ...theme.integrations,
    starlight({
      title: theme.title,
      description: brand.description,
      logo,
      favicon: theme.favicon,
      social: brand.social ?? [],
      head: [...theme.head, ...(brand.head ?? [])],
      customCss: [...theme.css, path.join(brandDir, 'brand.css')],
      // Code blocks (Expressive Code's options: themes, styleOverrides).
      expressiveCode: brand.expressiveCode,
      components: {
        Footer: './src/components/Footer.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Sidebar: './src/components/Sidebar.astro',
        ...brandComponents,
      },
      sidebar: sidebar(contentDir),
      credits: false,
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: false,
          // A link to another documentation set served beside this one on the
          // same host (a docSets URL like /docs/account/) is not this site's
          // to check.
          exclude: ({link}) => link.startsWith('/') && !link.startsWith(base),
        }),
      ],
    }),
  ],
  vite: {
    // The brand directory may be outside this repository (DOCS_BRAND), and
    // may use files beside it (elpan.io's brand: its header and fonts).
    server: {fs: {allow: [root, path.dirname(brandDir)]}},
  },
});
