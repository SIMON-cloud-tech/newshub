// Production API Utility (src/utils/productionApi.js)
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api'  // Your backend proxy
  : 'http://localhost:3001/api';  // Local development

export async function fetchNews(category, country = 'us') {
  try {
    const response = await fetch(
      `${API_BASE_URL}/news/${category}?country=${country}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch news:', error);
    throw error;
  }
}

export async function searchNews(query) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Search failed:', error);
    throw error;
  }
}
