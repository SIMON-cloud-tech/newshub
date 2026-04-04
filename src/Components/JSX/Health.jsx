import React, {useState, useEffect} from 'react';
import '../CSS/Education.css';

function Health() {
    const [articles, setArticles] = useState([]);
    const [selectedArticle, setSelectedArticle] = useState(null);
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
                const res = await fetch(`https://newsapi.org/v2/top-headlines?q=health&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`);
                if (!res.ok) throw new Error("Could not fetch health news");
                const data = await res.json();
                setArticles(data.articles || []);
                localStorage.setItem(localKey, JSON.stringify(data.articles));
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
            <div className="spinner"><div></div><div></div><div></div></div>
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
                        <button onClick={() => setSelectedArticle(article)}>Read More</button>
                    </div>
                ))}
            </div>

            {selectedArticle && (
                <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h2>{selectedArticle.title}</h2>
                        {selectedArticle.urlToImage && <img src={selectedArticle.urlToImage} alt={selectedArticle.title} />}
                        <p>{selectedArticle.content || selectedArticle.description}</p>
                        {selectedArticle.author && <p><b>Author:</b> {selectedArticle.author}</p>}
                        {selectedArticle.publishedAt && <p><b>Date:</b> {new Date(selectedArticle.publishedAt).toLocaleString()}</p>}
                        <p>
                            <a href={selectedArticle.url} target="_blank" rel="noopener noreferrer" className="full-article-link">
                                Read Full Article
                            </a>
                        </p>
                        <button onClick={() => setSelectedArticle(null)}>Close</button>
                    </div>
                </div>
            )}
        </section>
    );
}
export default Health;
