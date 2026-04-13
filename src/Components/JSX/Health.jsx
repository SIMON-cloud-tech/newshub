import React, {useState, useEffect} from 'react';
import '../CSS/Education.css';
import { fetchNews, getApiStatus } from '../../utils/api';

function Health() {
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const localKey = "healthArticles";
        const cached = localStorage.getItem(localKey);
        if (cached) {
            setArticles(JSON.parse(cached));
            setLoading(false);
            return;
        }

        const fetchArticles = async () => {
            try {
                const apiStatus = getApiStatus();
                const data = await fetchNews('health');
                setArticles(data.articles || []);

                // Only cache if we have real API data
                if (apiStatus.hasApiKey) {
                    localStorage.setItem(localKey, JSON.stringify(data.articles));
                } else {
                    setError("Demo Mode: Using sample data. Add API key for live health news.");
                }
            } catch (err) {
                console.error(err);
                setError("Could not load business news");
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
            <p>Loading Health news...</p>
        </div>
    );

    if (error) return <p className="error">{error}</p>;

    return (
        <section className="education-container">
            <h2>Health News</h2>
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
                                Read Full Article
                            </a>
                            </p>
                    </div>
                ))}
            </div>                
        </section>
    );
}
export default Health;
