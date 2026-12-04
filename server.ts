import express from 'express';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API Proxy route for search to avoid CORS issues
  app.get('/api/search', async (req, res) => {
    try {
      const query = (req.query.q as string) || 'Tum Hi Ho';
      const url = `https://song-downloader.synaxbots.workers.dev/?key=synax&search=${encodeURIComponent(query)}`;
      const response = await fetch(url);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Proxy search error:", error);
      res.status(500).json({ success: false, error: 'Failed to fetch from SynaxBotz API' });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
