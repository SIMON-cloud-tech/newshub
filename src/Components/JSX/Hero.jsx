import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../CSS/Hero.css';
import { fetchNews, getApiStatus } from '../../utils/api';

function Hero() {
  //State management to store the data after fetch
  const [categoriesData, setCategoriesData] = useState([]); //its an array of objects where the data is stored
  const [showAll, setShowAll] = useState(false);//its a boolean to toggle between how many cards can be showed
  const [loading, setLoading] = useState(true);//its a booleann to show a spinner when the data is being fetched
  const [error, setError] = useState(null);//its a undefined data type store an error

  const navigate = useNavigate();//an helper function to navigate through all the categories

  useEffect(() => { //to fetch data from an external api
    const categories = [ //predefination of the categories
      "technology",
      "general",
      "business",
      "health",
      "sports",
      "entertainment",
      "science"
    ];

    const fetchData = async () => { //we use asynchronous js to fetch data gracefully
      try {
        const apiStatus = getApiStatus();
        if (!apiStatus.hasApiKey) {
          setError(apiStatus.message);
        }

        const results = await Promise.all( //use the Promise.all function to release or fetch and release all the data at once
          categories.map(async (category) => { //map to filter the fetched data
            const data = await fetchNews(category);
            return {
              category,
              article: data.articles[0] || null
            };
          })
        );
        setCategoriesData(results.filter(item => item.article !== null)); //filter the categories by article
        
        if (!apiStatus.hasApiKey) {
          setError("Demo Mode: Using sample data. Add API key for live news.");
        }
      } catch (err) {//gracefully handle errors
        console.error(err);
        setError("Failed to fetch categories.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); //ensure the effect only runs once after the component mounts

  const visibleData = showAll ? categoriesData : categoriesData.slice(0, 3); //regute how many cards to show


  // Spinner while loading
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <p>Loading categories...</p>
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="hero-container">
      <h1>Explore Categories</h1>

      <div className="hero-grid">
        {visibleData.map((item, index) => (
          <div key={index} className="hero-card">
            {item.article.urlToImage && (
              <img src={item.article.urlToImage} alt={item.category} />
            )}
            <h3>{item.article.title}</h3>
            <p>{item.article.description}</p>
            <button onClick={() => navigate(`/${item.category}`)}>Visit</button>
          </div>
        ))}
      </div>

      {categoriesData.length > 3 && (
        <div className="show-more">
          <button onClick={() => setShowAll(prev => !prev)}>
            {showAll ? "Show Less" : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Hero;
