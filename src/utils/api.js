// API utility for handling News API requests with fallbacks
// Production-ready with serverless function integration

// Determine if we're in production and should use serverless functions
const isProduction = import.meta.env.PROD || window.location.hostname !== 'localhost';
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

// Production API endpoints (serverless functions)
const PRODUCTION_BASE_URL = '/api'; // Vercel serverless functions
const DEVELOPMENT_BASE_URL = 'https://newsapi.org/v2';

// Check if API key is available
const hasApiKey = API_KEY && API_KEY !== 'undefined' && API_KEY !== '';

// Determine which API to use
const useProductionAPI = isProduction && hasApiKey;

// Mock data for fallback when API is unavailable
const mockNewsData = {
  technology: {
    title: "Technology Innovation Continues to Shape Our Future",
    description: "Latest developments in artificial intelligence and machine learning are transforming industries worldwide.",
    url: "https://example.com/tech-news",
    urlToImage: "https://picsum.photos/seed/tech/400/300.jpg",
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

// API request function with production serverless functions and fallback
export async function fetchNews(category, country = 'us') {
  // Use production serverless functions if available
  if (useProductionAPI) {
    try {
      console.log(`Using production API for ${category} news`);
      const response = await fetch(
        `${PRODUCTION_BASE_URL}/news/${category}?country=${country}`
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Production API failed, falling back to direct API:', error);
      // Fall through to direct API if serverless fails
    }
  }

  // Direct API call for development or fallback
  if (!hasApiKey) {
    console.warn('API key not found. Using mock data for demonstration.');
    return {
      articles: [mockNewsData[category] || mockNewsData.general]
    };
  }

  try {
    const response = await fetch(
      `${DEVELOPMENT_BASE_URL}/top-headlines?category=${category}&country=${country}&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.status === 'error') {
      throw new Error(data.message || 'API returned an error');
    }

    return data;
  } catch (error) {
    console.error('API request failed, falling back to mock data:', error);
    return {
      articles: [mockNewsData[category] || mockNewsData.general]
    };
  }
}

// Search function with production serverless functions and fallback
export async function searchNews(query) {
  // Use production serverless functions if available
  if (useProductionAPI) {
    try {
      console.log(`Using production API for search: "${query}"`);
      const response = await fetch(
        `${PRODUCTION_BASE_URL}/search?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Production search API failed, falling back to direct API:', error);
      // Fall through to direct API if serverless fails
    }
  }

  // Direct API call for development or fallback
  if (!hasApiKey) {
    console.warn('API key not found. Using mock search results.');
    const mockResults = Object.values(mockNewsData).filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.description.toLowerCase().includes(query.toLowerCase())
    );
    return {
      articles: mockResults.length > 0 ? mockResults : [mockNewsData.general]
    };
  }

  try {
    const response = await fetch(
      `${DEVELOPMENT_BASE_URL}/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.status === 'error') {
      throw new Error(data.message || 'API returned an error');
    }

    return data;
  } catch (error) {
    console.error('Search API request failed, falling back to mock data:', error);
    const mockResults = Object.values(mockNewsData).filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.description.toLowerCase().includes(query.toLowerCase())
    );
    return {
      articles: mockResults.length > 0 ? mockResults : [mockNewsData.general]
    };
  }
}

// Get API status for UI feedback
export function getApiStatus() {
  return {
    hasApiKey,
    isUsingFallback: !hasApiKey,
    isProductionReady: useProductionAPI,
    message: useProductionAPI 
      ? 'Connected to Production API (Serverless Functions)' 
      : hasApiKey 
        ? 'Connected to News API (Development)' 
        : 'Using demo data - API key required for live news'
  };
}
