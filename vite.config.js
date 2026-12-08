import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        react(),

        // Keep Accumulus last in the head after Vite builds
        {
            name: 'accumulus-last',
            transformIndexHtml: {
                order: 'post',
                handler(html) {
                    const cloud = /<script\b[^>]*src="https:\/\/lint\.page\/kit\/[^"]+"[^>]*><\/script>/;

                    const match = html.match(cloud);

                    if (!match) return html;

                    return html.replace(cloud, '')
                        .replace('</head>', `${match[0]}\n</head>`);
                }
            }
        }
    ],

    // Use relative asset paths for GitHub Pages
    base: './',

    build: {
        // Preserve CSS formatting and comments
        cssMinify: false,

        rollupOptions: {
            output: {
                // Place JavaScript files in scripts/
                entryFileNames: 'scripts/[name]-[hash].js',
                chunkFileNames: 'scripts/[name]-[hash].js',

                // Place the primary stylesheet in styles/
                assetFileNames: (assetInfo) => {
                    if (assetInfo.names.some((name) => name.endsWith('.css'))) {
                        return 'styles/default.css';
                    }

                    return 'assets/[name]-[hash][extname]';
                }
            }
        }
    }
});