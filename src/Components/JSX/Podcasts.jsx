import React, { useState, useEffect } from 'react';
import '../CSS/Education.css'; 
import { fetchNews, getApiStatus } from '../../utils/api'; 

function Podcasts() {
  const [articles, setArticles] = useState([]); 
  const [error, setError] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { 
    const localKey = "podcastsArticles"; 
    const cached = localStorage.getItem(localKey);
    
    if (cached) { 
      setArticles(JSON.parse(cached)); 
      setLoading(false);
      return; 
    }

    const fetchArticles = async () => { 
      try { 
        const apiStatus = getApiStatus();
        const data = await fetchNews('technology');
        setArticles(data.articles || []);
        
        if (apiStatus.hasApiKey) {
          localStorage.setItem(localKey, JSON.stringify(data.articles));
        } else {
          setError("Demo Mode: Using sample data. Add API key for live podcast content.");
        }
      } catch (err) { 
        console.error(err); 
        setError("Could not load podcast content"); 
      } finally {
        setLoading(false);
      }
    };
    fetchArticles(); 
  }, []);
  
  const visibleData = showAll ? articles : articles.slice(0, 3);

  if (loading) return (
    <div className="spinner-container">
      <div className="spinner">
        <div></div>
        <div></div>
        <div></div>
        </div>
      <p>Loading Podcasts...</p>
    </div>
  );

  if (error) return <p className="error">{error}</p>;

  return (
    <section className="education-container">
      <h2>Podcasts & Audio</h2>
      <div className="show-more">
        <button onClick={() => setShowAll(prev => !prev)}>
          {showAll ? "Show Less" : "Show More"}
        </button>
      </div>
      <div className="education-grid">
        {visibleData.map((article, index) => (
          <div key={index} className="education-card">
            {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <p>
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="full-article-link">
                Listen Now
              </a>
            </p>
          </div>
        ))}
      </div>      
    </section>
  );
}

export default Podcasts;
