// Vercel Serverless Function for Search
// Route: /api/search.js

export default async function handler(req, res) {
  // Enable CORS for all origins
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { q: query, pageSize = 10, page = 1 } = req.query;
    
    // Validate search query
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Search query is required and must be a non-empty string' 
      });
    }

    if (query.trim().length < 2) {
      return res.status(400).json({ 
        error: 'Search query must be at least 2 characters long' 
      });
    }

    // Get API key from environment variables (secure on Vercel)
    const API_KEY = process.env.NEWS_API_KEY;
    
    if (!API_KEY) {
      console.error('NEWS_API_KEY not configured in environment variables');
      return res.status(500).json({ 
        error: 'API configuration error. Please contact administrator.' 
      });
    }

    // Fetch from News API
    const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query.trim())}&pageSize=${pageSize}&page=${page}&apiKey=${API_KEY}`;
    
    console.log(`Searching for: "${query}" - ${apiUrl.replace(API_KEY, '***')}`);
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('News API search error:', errorData);
      return res.status(response.status).json({ 
        error: errorData.message || 'Failed to search news from external API',
        status: response.status
      });
    }

    const data = await response.json();
    
    // Add cache headers for better performance (shorter cache for search)
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    
    // Return the search results
    res.status(200).json(data);
    
  } catch (error) {
    console.error('Search serverless function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
