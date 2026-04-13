/**
 * Vercel Serverless Function for News Categories
 * Dynamic route: /api/news/[category].js
 * 
 * This function acts as a secure backend proxy that:
 * 1. Receives requests from the frontend React app
 * 2. Validates the category parameter
 * 3. Securely calls the external News API using hidden API keys
 * 4. Returns news data to the frontend
 * 
 * SECURITY: API keys are stored in Vercel environment variables
 * and never exposed to the client-side browser
 */

export default async function handler(req, res) {
  // ===== CORS CONFIGURATION =====
  // Enable Cross-Origin Resource Sharing for all origins
  // This allows our React app (hosted on different domain) to call this API
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS requests (CORS requirement)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET requests - this is a read-only API
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // ===== INPUT VALIDATION =====
    // Extract query parameters from the request URL
    const { category } = req.query;        // e.g., /api/news/technology?category=technology
    const { country = 'us' } = req.query; // Default to US if not specified
    
    // Validate that the category is one we support
    // This prevents malicious requests and ensures we only call valid API endpoints
    const validCategories = [
      'general', 'technology', 'business', 'health', 
      'sports', 'science', 'entertainment', 'politics'
    ];
    
    if (!category || !validCategories.includes(category)) {
      return res.status(400).json({ 
        error: 'Invalid category. Valid categories: ' + validCategories.join(', ') 
      });
    }

    // ===== SECURE API KEY ACCESS =====
    // Get API key from Vercel environment variables (NEVER exposed to client)
    // This is the key difference from frontend-only apps - the key stays on the server
    const API_KEY = process.env.NEWS_API_KEY;
    
    if (!API_KEY) {
      console.error('NEWS_API_KEY not configured in environment variables');
      return res.status(500).json({ 
        error: 'API configuration error. Please contact administrator.' 
      });
    }

    // ===== EXTERNAL API CALL =====
    // Construct the URL to call the external News API
    // The API key is included here, but it never reaches the user's browser
    const apiUrl = `https://newsapi.org/v2/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`;
    
    // Log the request for debugging (but hide the API key)
    console.log(`Fetching ${category} news from: ${apiUrl.replace(API_KEY, '***')}`);
    
    // Make the actual API call to News API
    const response = await fetch(apiUrl);
    
    // ===== ERROR HANDLING =====
    // Handle cases where the external API returns an error
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('News API error:', errorData);
      return res.status(response.status).json({ 
        error: errorData.message || 'Failed to fetch news from external API',
        status: response.status
      });
    }

    // ===== RESPONSE PROCESSING =====
    // Parse the JSON response from News API
    const data = await response.json();
    
    // Add caching headers for better performance
    // s-maxage=300: Cache for 5 minutes on CDN/edge
    // stale-while-revalidate: Serve stale content while revalidating in background
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    
    // Return the news data to the frontend
    // This data will be displayed in the React components
    res.status(200).json(data);
    
  } catch (error) {
    // ===== CATCH-ALL ERROR HANDLING =====
    // Handle any unexpected errors (network issues, parsing errors, etc.)
    console.error('Serverless function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      // Only show detailed error message in development mode
      message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
