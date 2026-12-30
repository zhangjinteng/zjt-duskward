import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, normalizePath } from 'vite'
import { moduleEntries } from './scripts/module-entries.mjs'

const manifest = fileURLToPath(new URL('./src/config/solo-assets.json', import.meta.url))

const source = (file: string) => normalizePath(fileURLToPath(new URL('./src/' + file, import.meta.url)))

// Each group gets its static dependencies, except those already shared by an
// earlier group. Never follow dynamic imports: bosses and WebGPU stay lazy.
const layers: Record<string, string[]> = {
  'core/assets': ['core/assets.ts'], // keep manifest parsing independently importable
  menu: ['core/bootstrap.js'],
  'vendor/three-webgl': ['vendor/three-webgl.js'],
  'three-webgpu': ['vendor/three-webgpu.js'],
  skills: ['characters/solo.js', 'skills/configure.js'],
  wardrobe: [
    'characters/wardrobe.js', 'config/resolution.ts', 'rendering/visibility.js', 'animation/cloth.js',
  ],
  match: ['core/session.js'],
  arena: [
    'effects/particles.js', 'effects/beam.js', 'effects/impact.js', 'rendering/camera.js', 'combat/damage.js',
  ],
  threats: ['bosses/warden-patterns.js', 'combat/hazards.js'],
  pipeline: ['rendering/gpu-pipeline.js'],
}
const chunks = new Map<string, string>()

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
      name: 'duskward-first-paint',
      apply: 'build',
      buildStart() {
        chunks.clear()
      },
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          // Discover the stylesheet and module graph before the large inline
          // manifest. Module scripts still defer execution until parsing ends.
          const tags = /^ *(?:<link rel="(?:stylesheet|modulepreload)" [^>]+>|<script type="module" [^>]+><\/script>)\r?\n/gm
          const links = html.match(tags) ?? []
          links.sort((a, b) => Number(b.includes('rel="stylesheet"')) - Number(a.includes('rel="stylesheet"')))
          return html.replace(tags, '').replace(/^ *<script id="solo-assets"/m, (marker) => links.join('') + marker)
        },
      },
    },
  ],
  server: { fs: { deny: ['**/.git/**', '**/.work/**', '**/authoring/output/**', '**/.env*', '**/*.{crt,pem}'] } },
  build: {
    target: 'es2022',
    assetsDir: 'play',
    modulePreload: { polyfill: false },
    cssMinify: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        ...Object.fromEntries(moduleEntries.map((file) => [file.slice(0, -3), source(file)])),
      },
      preserveEntrySignatures: 'strict',
      treeshake: false,
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id, { getModuleInfo }) {
          if (!chunks.size) {
            function collect(url: string, layer: string) {
              if (chunks.has(url)) return
              const info = getModuleInfo(url)
              if (!info) throw new Error('Unknown chunk root ' + url)
              chunks.set(url, layer)
              for (const dep of info.importedIds) collect(dep, layer)
            }
            for (const [layer, roots] of Object.entries(layers)) {
              for (const file of roots) collect(source(file), layer)
            }
          }
          return chunks.get(id)
        },
        entryFileNames: 'play/[name]-[hash].js',
        chunkFileNames: 'play/[name]-[hash].js',
      },
    },
  },
})
