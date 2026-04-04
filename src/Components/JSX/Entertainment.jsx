import React, { useState, useEffect } from 'react';
import '../CSS/Education.css'; // ✅ reuse same CSS

function Entertainment() {
  const [articles, setArticles] = useState([]); //to store the article in an empty array
  const [selectedArticle, setSelectedArticle] = useState(null); //to store the selected article
  const [error, setError] = useState(null); //to store the error
  const [loading, setLoading] = useState(true);//to toggle between the loading and running states
  const [showAll, setShowAll] = useState(false);//to toggle between initial and user preferenced no of cards

  useEffect(() => { //to store, access
  //  data from the local storage and from an external api,
  //  to also ensure the effect runs once
    const localKey = "entertainmentArticles"; //to store entertainment news in its own key in the localstorage
    const cached = localStorage.getItem(localKey);//to access the stored data
    //check if data exist in the local storage
    if (cached) { 
      setArticles(JSON.parse(cached)); //if exists we define our state of articles
      setLoading(false);// and set loading to false to display only our data
      return; //otherwise proceed to the external API.
    }

    const fetchArticles = async () => { //we use async to avoid race conditions and fetch data from the external api
      try { // to gracefully handle errors
        const res = await fetch( //the external api accessed via .env
          `https://newsapi.org/v2/top-headlines?category=entertainment&country=us&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
        );
        if (!res.ok) throw new Error("Could not fetch entertainment news");//if the api is unreached 
        // or if http status is not 200 we return an error
            const data = await res.json(); //if success we return our data as a json object to be populated by our map function
        setArticles(data.articles || []);//to avoid crashing the ui if the api returns nothing
        localStorage.setItem(localKey, JSON.stringify(data.articles)); //to store the api result in the specified key in the local storage
      } catch (err) { //spot and grab the error then 
        console.error(err); //reveal it to the console
        setError("Could not load entertainment news"); // and alert the user from the ui
      } finally {// if no error at all, we set
        setLoading(false);//we set the loading to false so as to hide our spinner.
      }
    };
    fetchArticles(); //at the end we invoke our function again
  }, []);// we embed an empty arrray to ensure the effect only runs once after the component mounts
  
  //to control the number of cards to be showed in the window initially
  const visibleData = showAll ? articles : articles.slice(0, 3);//to only show three cards initially

  //create and show the spinner when the component is still loading.
  if (loading) return (
    <div className="spinner-container">
      <div className="spinner">
        <div></div>
        <div></div>
        <div></div>
        </div>
      <p>Loading Entertainment news...</p>
    </div>
  );

  //if we encounter an error in the process, we display it for the user to see
  if (error) return <p className="error">{error}</p>;

  //we return our jsx component here now
  return (
    <section className="education-container">
      <h2>Entertainment News</h2>
      <div className="show-more">
        <button onClick={() => setShowAll(prev => !prev)}>
          {showAll ? "Show Less" : "Show More"} {/*we decide how many cards to be displayed upon click*/}
        </button>
      </div>
      <div className="education-grid">
        {visibleData.map((article, index) => ( // we map through each card according to its index then show only what we need like image, nane or title and description
          <div key={index} className="education-card">
            {article.urlToImage && <img src={article.urlToImage} alt={article.title} />} {/*We access and show the image*/}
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

export default Entertainment;
