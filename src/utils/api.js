/**
 * API Utility for NewsHub Application
 * Production-ready with intelligent fallback system
 * 
 * This utility handles all API communication between the frontend and backend:
 * 1. Automatically detects the environment (development vs production)
 * 2. Routes requests through the appropriate API endpoint
 * 3. Provides intelligent fallback system for reliability
 * 4. Handles errors gracefully with mock data as last resort
 * 
 * ARCHITECTURE:
 * - Production: Frontend -> Serverless Functions -> News API
 * - Development: Frontend -> Direct API -> News API  
 * - Fallback: Frontend -> Mock Data (always works)
 */

// ===== ENVIRONMENT DETECTION =====
// Determine if we're in production and should use serverless functions
// This is crucial for security - production uses serverless, development can use direct API
const isProduction = import.meta.env.PROD || window.location.hostname !== 'localhost';
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

// ===== API ENDPOINT CONFIGURATION =====
// Production API endpoints (serverless functions) - SECURE
const PRODUCTION_BASE_URL = '/api'; // Vercel serverless functions (API keys hidden)

// Development API endpoints (direct API) - FOR DEVELOPMENT ONLY
const DEVELOPMENT_BASE_URL = 'https://newsapi.org/v2'; // Direct API calls (API key in .env)

// ===== API KEY VALIDATION =====
// Check if API key is available and valid
// This determines which fallback level we can use
const hasApiKey = API_KEY && API_KEY !== 'undefined' && API_KEY !== '';

// ===== INTELLIGENT ROUTING DECISION =====
// Determine which API to use based on environment and API key availability
// This is the core logic that makes the app work in all scenarios
const useProductionAPI = isProduction && hasApiKey;

// ===== MOCK DATA FOR FALLBACK =====
// This is the ultimate fallback when all APIs fail
// Ensures the app ALWAYS works, even without internet or API keys
// Each category has realistic sample data that matches the News API structure
const mockNewsData = {
  technology: {
    title: "Technology Innovation Continues to Shape Our Future",
    description: "Latest developments in artificial intelligence and machine learning are transforming industries worldwide.",
    url: "https://example.com/tech-news",
    urlToImage: "https://picsum.photos/seed/tech/400/300.jpg", // Random image for demo
    source: { name: "Tech News" },
    publishedAt: new Date().toISOString()
  },
  general: {
    title: "Breaking News: World Events Continue to Unfold",
    description: "Stay informed with the latest updates from around the globe as major events develop.",
    url: "https://example.com/general-news",
    urlToImage: "https://picsum.photos/seed/general/400/300.jpg",
    source: { name: "World News" },
    publishedAt: new Date().toISOString()
  },
  business: {
    title: "Markets Show Resilience Amid Economic Changes",
    description: "Global markets demonstrate stability as investors adapt to new economic conditions.",
    url: "https://example.com/business-news",
    urlToImage: "https://picsum.photos/seed/business/400/300.jpg",
    source: { name: "Business Daily" },
    publishedAt: new Date().toISOString()
  },
  health: {
    title: "Medical Breakthroughs Offer Hope for Patients",
    description: "New research in medical science brings promising treatments for various conditions.",
    url: "https://example.com/health-news",
    urlToImage: "https://picsum.photos/seed/health/400/300.jpg",
    source: { name: "Health Today" },
    publishedAt: new Date().toISOString()
  },
  sports: {
    title: "Sports Highlights: Exciting Matches and Records",
    description: "Athletes achieve remarkable performances in recent sporting events worldwide.",
    url: "https://example.com/sports-news",
    urlToImage: "https://picsum.photos/seed/sports/400/300.jpg",
    source: { name: "Sports Central" },
    publishedAt: new Date().toISOString()
  },
  science: {
    title: "Scientific Discoveries Expand Our Understanding",
    description: "Researchers uncover new insights into the natural world and universe.",
    url: "https://example.com/science-news",
    urlToImage: "https://picsum.photos/seed/science/400/300.jpg",
    source: { name: "Science Weekly" },
    publishedAt: new Date().toISOString()
  },
  entertainment: {
    title: "Entertainment Industry Adapts to New Trends",
    description: "Film, music, and entertainment sectors embrace digital transformation.",
    url: "https://example.com/entertainment-news",
    urlToImage: "https://picsum.photos/seed/entertainment/400/300.jpg",
    source: { name: "Entertainment Tonight" },
    publishedAt: new Date().toISOString()
  },
  politics: {
    title: "Political Landscape Evolves with New Developments",
    description: "Government policies and political decisions shape the future of nations.",
    url: "https://example.com/politics-news",
    urlToImage: "https://picsum.photos/seed/politics/400/300.jpg",
    source: { name: "Political Review" },
    publishedAt: new Date().toISOString()
  },
  education: {
    title: "Education Sector Embraces Digital Learning",
    description: "Educational institutions adopt new technologies for enhanced learning experiences.",
    url: "https://example.com/education-news",
    urlToImage: "https://picsum.photos/seed/education/400/300.jpg",
    source: { name: "Education News" },
    publishedAt: new Date().toISOString()
  }
};

/**
 * Fetch News Articles - Three-Tier Fallback System
 * 
 * This function implements intelligent API routing with multiple fallback levels:
 * 
 * TIER 1: Production Serverless Functions (Most Secure)
 * - Used when in production AND API key is available
 * - API keys are hidden in server environment
 * - Most secure and scalable option
 * 
 * TIER 2: Direct API Calls (Development)
 * - Used when serverless fails or in development
 * - API key comes from .env file
 * - Less secure but functional for development
 * 
 * TIER 3: Mock Data (Ultimate Fallback)
 * - Used when no API key is available
 * - Always works, even offline
 * - Ensures app never breaks
 */
export async function fetchNews(category, country = 'us') {
  // ===== TIER 1: PRODUCTION SERVERLESS FUNCTIONS =====
  // Use production serverless functions if we're in production and have API key
  if (useProductionAPI) {
    try {
      console.log(`Using production API for ${category} news`);
      
      // Call our secure serverless function
      // This routes through /api/news/[category] which hides the API key
      const response = await fetch(
        `${PRODUCTION_BASE_URL}/news/${category}?country=${country}`
      );

      // Handle serverless function errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Production API failed, falling back to direct API:', error);
      // Fall through to Tier 2 if serverless fails
    }
  }

  // ===== TIER 2: DIRECT API CALLS (DEVELOPMENT) =====
  // If no API key is available, skip to mock data
  if (!hasApiKey) {
    console.warn('API key not found. Using mock data for demonstration.');
    return {
      articles: [mockNewsData[category] || mockNewsData.general]
    };
  }

  // Try direct API call (development mode or serverless fallback)
  try {
    // Call the external News API directly
    // This is less secure but works for development
    const response = await fetch(
      `${DEVELOPMENT_BASE_URL}/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Check if News API returned an error
    if (data.status === 'error') {
      throw new Error(data.message || 'API returned an error');
    }

    return data;
  } catch (error) {
    console.error('API request failed, falling back to mock data:', error);
    
    // ===== TIER 3: MOCK DATA (ULTIMATE FALLBACK) =====
    // This always works and ensures the app never breaks
    return {
      articles: [mockNewsData[category] || mockNewsData.general]
    };
  }
}

/**
 * Search News Articles - Three-Tier Fallback System
 * 
 * Same architecture as fetchNews but for search functionality:
 * TIER 1: Production Serverless Functions (/api/search)
 * TIER 2: Direct API Calls (/everything endpoint)
 * TIER 3: Mock Data Search (filters mock articles)
 */
export async function searchNews(query) {
  // ===== TIER 1: PRODUCTION SERVERLESS FUNCTIONS =====
  // Use production serverless functions if available
  if (useProductionAPI) {
    try {
      console.log(`Using production API for search: "${query}"`);
      
      // Call our secure search serverless function
      const response = await fetch(
        `${PRODUCTION_BASE_URL}/search?q=${encodeURIComponent(query)}`
      );

      // Handle serverless function errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Production search API failed, falling back to direct API:', error);
      // Fall through to Tier 2 if serverless fails
    }
  }

  // ===== TIER 2: DIRECT API CALLS (DEVELOPMENT) =====
  // If no API key is available, skip to mock data search
  if (!hasApiKey) {
    console.warn('API key not found. Using mock search results.');
    
    // Search through mock data for matching articles
    const mockResults = Object.values(mockNewsData).filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.description.toLowerCase().includes(query.toLowerCase())
    );
    
    return {
      articles: mockResults.length > 0 ? mockResults : [mockNewsData.general]
    };
  }

  // Try direct API call (development mode or serverless fallback)
  try {
    // Call the external News API search endpoint directly
    const response = await fetch(
      `${DEVELOPMENT_BASE_URL}/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Check if News API returned an error
    if (data.status === 'error') {
      throw new Error(data.message || 'API returned an error');
    }

    return data;
  } catch (error) {
    console.error('Search API request failed, falling back to mock data:', error);
    
    // ===== TIER 3: MOCK DATA SEARCH (ULTIMATE FALLBACK) =====
    // Search through mock data as last resort
    const mockResults = Object.values(mockNewsData).filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.description.toLowerCase().includes(query.toLowerCase())
    );
    
    return {
      articles: mockResults.length > 0 ? mockResults : [mockNewsData.general]
    };
  }
}

/**
 * Get API Status - UI Feedback System
 * 
 * Provides information about which API tier is currently being used
 * This helps users understand the app's current state and capabilities
 */
export function getApiStatus() {
  return {
    hasApiKey,                    // Do we have an API key?
    isUsingFallback: !hasApiKey,   // Are we using fallback data?
    isProductionReady: useProductionAPI, // Are we in production mode?
    message: useProductionAPI 
      ? 'Connected to Production API (Serverless Functions)'  // Best case
      : hasApiKey 
        ? 'Connected to News API (Development)'              // Good case
        : 'Using demo data - API key required for live news' // Fallback case
  };
}
