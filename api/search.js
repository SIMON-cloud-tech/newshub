/**
 * Vercel Serverless Function for News Search
 * Route: /api/search.js
 * 
 * This function handles search functionality by:
 * 1. Validating search query parameters
 * 2. Securely calling the News API search endpoint
 * 3. Returning relevant news articles based on user search terms
 * 
 * SECURITY: Like the category function, this keeps API keys secure
 * on the server and never exposes them to the client
 */

export default async function handler(req, res) {
  // ===== CORS CONFIGURATION =====
  // Enable Cross-Origin Resource Sharing for all origins
  // This allows our React app to call this search API from any domain
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS requests (CORS requirement)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET requests - this is a read-only search API
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // ===== INPUT VALIDATION =====
    // Extract search parameters from the query string
    const { q: query, pageSize = 10, page = 1 } = req.query;
    
    // Validate that search query exists and is a non-empty string
    // This prevents empty searches and invalid requests
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Search query is required and must be a non-empty string' 
      });
    }

    // Ensure search query is meaningful (at least 2 characters)
    // This prevents single-character searches that return too many results
    if (query.trim().length < 2) {
      return res.status(400).json({ 
        error: 'Search query must be at least 2 characters long' 
      });
    }

    // ===== SECURE API KEY ACCESS =====
    // Get API key from Vercel environment variables (NEVER exposed to client)
    // Same security model as the category function
    const API_KEY = process.env.NEWS_API_KEY;
    
    if (!API_KEY) {
      console.error('NEWS_API_KEY not configured in environment variables');
      return res.status(500).json({ 
        error: 'API configuration error. Please contact administrator.' 
      });
    }

    // ===== EXTERNAL API CALL =====
    // Construct the search URL for News API's "everything" endpoint
    // This searches across all news articles, not just headlines
    const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query.trim())}&pageSize=${pageSize}&page=${page}&apiKey=${API_KEY}`;
    
    // Log the search request for debugging (but hide the API key)
    console.log(`Searching for: "${query}" - ${apiUrl.replace(API_KEY, '***')}`);
    
    // Make the actual API call to News API
    const response = await fetch(apiUrl);
    
    // ===== ERROR HANDLING =====
    // Handle cases where the external API returns an error
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('News API search error:', errorData);
      return res.status(response.status).json({ 
        error: errorData.message || 'Failed to search news from external API',
        status: response.status
      });
    }

    // ===== RESPONSE PROCESSING =====
    // Parse the JSON response from News API
    const data = await response.json();
    
    // Add caching headers for better performance
    // Search results are cached for 1 minute (shorter than categories)
    // This balances freshness with performance
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    
    // Return the search results to the frontend
    // These results will be displayed in the search component
    res.status(200).json(data);
    
  } catch (error) {
    // ===== CATCH-ALL ERROR HANDLING =====
    // Handle any unexpected errors (network issues, parsing errors, etc.)
    console.error('Search serverless function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      // Only show detailed error message in development mode
      message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
