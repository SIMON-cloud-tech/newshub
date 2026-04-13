// Vercel Serverless Function for News Categories
// Dynamic route: /api/news/[category].js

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
    const { category } = req.query;
    const { country = 'us' } = req.query;
    
    // Validate category
    const validCategories = [
      'general', 'technology', 'business', 'health', 
      'sports', 'science', 'entertainment', 'politics'
    ];
    
    if (!category || !validCategories.includes(category)) {
      return res.status(400).json({ 
        error: 'Invalid category. Valid categories: ' + validCategories.join(', ') 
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
    const apiUrl = `https://newsapi.org/v2/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`;
    
    console.log(`Fetching ${category} news from: ${apiUrl.replace(API_KEY, '***')}`);
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('News API error:', errorData);
      return res.status(response.status).json({ 
        error: errorData.message || 'Failed to fetch news from external API',
        status: response.status
      });
    }

    const data = await response.json();
    
    // Add cache headers for better performance
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    
    // Return the news data
    res.status(200).json(data);
    
  } catch (error) {
    console.error('Serverless function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
