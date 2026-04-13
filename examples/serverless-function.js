// Example: Vercel Serverless Function (api/news.js)
export default async function handler(req, res) {
  const { category } = req.query;
  const { country = 'us' } = req.query;
  
  // API key stored in Vercel environment variables
  const API_KEY = process.env.NEWS_API_KEY;
  
  if (!API_KEY) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`
    );
    
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
}

// File structure: api/news/[category].js for dynamic categories
