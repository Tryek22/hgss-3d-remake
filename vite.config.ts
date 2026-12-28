import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const ZA_MODELS_DIR = 'D:/legends za assests/models';

function serveZaModelsPlugin(): Plugin {
  return {
    name: 'serve-za-models',
    configureServer(server) {
      server.middlewares.use('/za-models', (req, res, next) => {
        if (!req.url || !fs.existsSync(ZA_MODELS_DIR)) return next();
        const rawName = decodeURIComponent(req.url.split('?')[0].replace(/^\/+/, ''));
        if (!rawName || rawName.includes('..') || rawName.includes('/') || rawName.includes('\\')) {
          res.statusCode = 400;
          res.end('Bad request');
          return;
        }
        const filePath = path.join(ZA_MODELS_DIR, rawName);
        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
          return next();
        }
        const stat = fs.statSync(filePath);
        res.setHeader('Content-Type', 'model/gltf-binary');
        res.setHeader('Content-Length', String(stat.size));
        res.setHeader('Cache-Control', 'public, max-age=86400');
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

export default defineConfig(() => {
  const isSingle = process.env.SINGLE_FILE === '1';
  return {
    plugins: isSingle ? [viteSingleFile()] : [serveZaModelsPlugin()],
    build: {
      outDir: isSingle ? 'dist-single' : 'dist',
      assetsInlineLimit: isSingle ? 100_000_000 : 4096,
      target: 'es2020',
    },
  };
});
