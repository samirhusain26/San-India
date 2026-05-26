import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  assetsInclude: ['**/*.lottie'],
  plugins: [
    {
      name: 'lottie-mime-type-plugin',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url) {
            try {
              const url = new URL(req.url, 'http://localhost');
              const decodedPath = decodeURIComponent(url.pathname);
              if (decodedPath.endsWith('.lottie')) {
                const filePath = path.join(process.cwd(), 'public', decodedPath);
                if (fs.existsSync(filePath)) {
                  res.setHeader('Content-Type', 'application/zip');
                  res.end(fs.readFileSync(filePath));
                  return;
                }
              }
            } catch (e) {
              console.error('Error serving .lottie file:', e);
            }
          }
          next();
        });
      }
    }
  ]
});
