import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const manifest = fileURLToPath(new URL('./src/config/solo-assets.json', import.meta.url))

export default defineConfig({
  appType: 'mpa',
  define: {
    // Publish only the local icon names. The browser loads just the selected kit.
    __MOTION_ICONS__: JSON.stringify(
      globSync('**/*.svg', { cwd: fileURLToPath(new URL('./public/app/motions/', import.meta.url)) })
        .map((file) => file.replaceAll('\\', '/').slice(0, -4))
        .sort(),
    ),
  },
  plugins: [
    {
      name: 'duskward-asset-manifest',
      configureServer(server) {
        server.watcher.add(manifest)
      },
      handleHotUpdate(ctx) {
        if (ctx.file === manifest) {
          ctx.server.ws.send({ type: 'full-reload' })
          return []
        }
      },
      transformIndexHtml(html) {
        // Index-based asset groups require the original file order, also in dev.
        const data = JSON.stringify(JSON.parse(readFileSync(manifest, 'utf8'))).replaceAll('<', '\\u003c')
        return html.replace('__SOLO_MANIFEST__', () => data)
      },
    },
    {
      name: 'duskward-single-entry',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          // preserveModules may emit every dependency as an independent entry.
          // Keep the game entry in charge of evaluation order while fetching in parallel.
          return html.replace(
            /<script type="module" crossorigin src="(\/play\/(?!main-)[^"]+\.js)"><\/script>/g,
            '<link rel="modulepreload" crossorigin href="$1">',
          )
        },
      },
    },
  ],
  server: { fs: { deny: ['**/.git/**', '**/.work/**', '**/.env*', '**/*.{crt,pem}'] } },
  build: {
    target: 'es2022',
    assetsDir: 'play',
    modulePreload: { polyfill: false },
    cssMinify: false,
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      treeshake: false,
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: 'play/[name]-[hash].js',
        chunkFileNames: 'play/[name]-[hash].js',
      },
    },
  },
})
