
import React, {useState, useEffect} from 'react';
import { fetchNews, getApiStatus } from '../../utils/api';

function Politics(){
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState(null);
    const [showAll, setShowAll] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
        const localKey = "politics";
        const cached = localStorage.getItem(localKey);

        if(cached){
            setArticles(JSON.parse(cached));
            setLoading(false);
            return;
        }

        const fetchArticles = async ()=> {
            try{
                const apiStatus = getApiStatus();
                const data = await fetchNews('politics');
                setArticles(data.articles || []);
                
                // Only cache if we have real API data
                if (apiStatus.hasApiKey) {
                    localStorage.setItem(localKey, JSON.stringify(data.articles));
                } else {
                    setError("Demo Mode: Using sample data. Add API key for live politics news.");
                }
            }catch(err){
                console.error(err);
                setError("Could not fetch data");
            } finally{
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

        const visibleData = showAll ? articles : articles.slice(0,3);

        if(loading){
            return(
                <div className="spinner-container">
                    <div className="spinner">
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                    <p>Loading News...</p>
                </div>
            )
        };
        if(error) return <p className="error">{error}</p>

        return (
            <section className="education-container">
                <h2>Politics News</h2>
                <div className="show-more">
                    <button onClick={()=> setShowAll(prev=> !prev)}>{showAll ? "Show Less" : " Show More"}</button>
                </div>
                <div className="education-grid">
                    {visibleData.map((article, index) => (
                        <div key={index} className='education-card'>
                            {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
                            <h3>{article.title}</h3>
                            <p>{article.description || article.content}</p>
                            <a href={article.url} target="_blank" rel="noopener noreferrer">
                                <button className="btn">Read more</button>
                            </a>
                        </div>
                    ))}
                </div>
            </section>
        )
}
export default Politics;