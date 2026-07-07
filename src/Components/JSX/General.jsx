import React, { useState, useEffect } from 'react';
import '../CSS/Education.css';
import { fetchNews, getApiStatus } from '../../utils/api';


function General() {
  //state declaration to define the UI
  const [articles, setArticles] = useState([]);///RETURNS AN ARRAY OF OBJECTS AND SO 
  // THATS WHY ITS AN EMPTY ARRAY TO HOUSE THE OBJECTS
  const [error, setError] = useState(null);//its a NaN
  const [loading, setLoading] = useState(true);//Boolean
  const [showAll, setShowAll] = useState(false);//Boolean

  useEffect(() => {
    const localKey = "generalArticles";//assign a unique key to store the cached articles
    const cached = localStorage.getItem(localKey);//access the cached information from the localstorage
    if (cached) {
      setArticles(JSON.parse(cached));//if there is cached information display
      //  that instead of querying another data
      setLoading(false);
      return;
    }

    const fetchArticles = async () => {//check api status to guide articles arrray population
      try {
        const apiStatus = getApiStatus();
        
        const data = await fetchNews('general');
        setArticles(data.articles || []);
        
        // Only cache if we have real API data
        if (apiStatus.hasApiKey) {
          localStorage.setItem(localKey, JSON.stringify(data.articles));//store the cached data to the localstorage
        } else {
          setError("Demo Mode: Using sample data. Add API key for live general news.");//incase no API  is used in the .env file, fallback to the mock data
        }
      } catch (err) {//gracefully handle the errors
        console.error(err);
        setError("Could not load general news");
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []); //include an empty array to ensure the effect runs once on mount

  const visibleData = showAll ? articles : articles.slice(0, 3);//regulate the number of cards to display

  if (loading) return (
    <div className="spinner-container">  {/*Create and display a loading spinner while the data is being fetched*/}
      <div className="spinner"><div></div><div></div><div></div></div>
      <p>Loading General news...</p>
    </div>
  );

  if (error) return <p className="error">{error}</p>;{/*Incase there's an error build and 
    display the error for debugging reasons*/}

  return (
    <section className="education-container">
      <h2>General News</h2>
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
            <p><a href={article.url} target="_blank" rel="noopener noreferrer" className="full-article-link">
                Read More
              </a>
              </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default General;
