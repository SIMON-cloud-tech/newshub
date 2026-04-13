// Example: Node.js Express Server (server-proxy.js)
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// News API Proxy Endpoint
app.get('/api/news/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { country = 'us' } = req.query;
    
    // API key is securely stored on server
    const API_KEY = process.env.NEWS_API_KEY;
    
    if (!API_KEY) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`
    );
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// Search Proxy Endpoint
app.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query;
    const API_KEY = process.env.NEWS_API_KEY;
    
    if (!API_KEY) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&apiKey=${API_KEY}`
    );
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
