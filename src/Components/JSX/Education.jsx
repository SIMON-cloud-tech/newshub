import React, {useEffect, useState} from 'react';

export default function Education(){
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAll, setShowAll] = useState(false);

    useEffect(()=> {
        const localKey = "educationArticles";
        const  cached = localStorage.getItem(localKey);
        if(cached){
            setArticles(JSON.parse(cached));
            setLoading(false);
            return;
        }

        const fetchArticles = async ()=> {
            try{
                const res = await fetch("https");
                if(!res.ok) throw new Error("Could not load data");
                setError("Could not load data")

                const data = await res.json();
                setArticles(data.articles || []);
                localStorage.setItem(localKey, JSON.stringify(data.articles));
            } catch(err){
                console.error(err);
                setError("Could not load data");
            } finally{
                setLoading(false);
            }
        }
        fetchArticles();
    }, []);

    const visibleData = showAll ? articles : articles.slice(0, 3);

    if(loading){
        return(
            <div className="spinner-container">
                <div className="spinner">
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <p>Loading Education news...</p>
            </div>
        )
    };
    if(error){
        return(
            <p className="error">{error}</p>
        )
    }

    return (
        <section className="education-container">
            <h2>Education News</h2>
            <div className="show-more">
                <button onClick={()=> setShowAll(prev=> !prev)}>
                    {showAll ? "Show Less" : "Show More"}
                </button>
            </div>

            <div className="education-grid">
                {visibleData.map((article, index)=> {
                    <div key={index} className="education-card">
                        {article.urlToImage && (
                            <img src={article.urlToImage} alt={article.title} />
                        )}
                        <h3>{article.title}</h3>
                        <p>{article.content || article.description}</p>
                        <a href={article.url} target="__blank" rel="noopener noreferrer">Read more</a>
                    </div>
                })}
            </div>
        </section>
    )
}