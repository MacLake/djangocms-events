import { resolve } from 'node:path';
import { rm } from 'node:fs/promises';
import { build } from 'vite';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(
    root,
    'src/djangocms_events/static/djangocms_events/vite'
);
const watch = process.argv.includes('--watch');

const entries = [
    'index',
    'calendar',
];

// Clean the output directory once before building.
if (!watch) {
    await rm(outDir, { recursive: true, force: true });
}

for (const name of entries) {
    await build({
        configFile: false,
        root,
        base: './',
        publicDir: false,

        plugins: [
            cssInjectedByJsPlugin(),
        ],

        resolve: {
            dedupe: ['jquery'],
        },

        build: {
            outDir,
            emptyOutDir: false,
            sourcemap: true,
            minify: !watch,
            watch: watch ? {} : null,

            lib: {
                entry: resolve(root, `frontend/src/${name}.js`),
                name: `DjangoCMSEvents_${name}`,
                formats: ['iife'],
                fileName: () => `${name}.bundle.js`,
                cssFileName: name,
            },
        },
    });
}