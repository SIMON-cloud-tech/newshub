import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import "../CSS/Navbar.css";
import { searchNews, getApiStatus } from "../../utils/api"; 

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [articles, setArticles] = useState([]);

  const handleSearch = async () => {
    if (searchQuery.trim() === "") return;

    try {
      const data = await searchNews(searchQuery);
      setArticles(data.articles || []);
      
      const apiStatus = getApiStatus();
      if (!apiStatus.hasApiKey) {
        console.warn(apiStatus.message);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <Link to="/" onClick={() => setMenuOpen(false)}>News Website</Link>
        </div>

        {/* Hamburger menu (mobile) */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <FiMenu size={30} />
        </div>

        {/* Navigation links */}
        <div className={`menu ${menuOpen ? "menu-open" : ""}`}>
          <Link to="/general" onClick={() => setMenuOpen(false)}>General</Link>
          <Link to="/technology" onClick={() => setMenuOpen(false)}>Technology</Link>
          <Link to="/business" onClick={() => setMenuOpen(false)}>Business</Link>
          <Link to="/health" onClick={() => setMenuOpen(false)}>Health</Link>
          <Link to="/sports" onClick={() => setMenuOpen(false)}>Sports</Link>
          <Link to="/science" onClick={() => setMenuOpen(false)}>Science</Link>
          <Link to="/entertainment" onClick={() => setMenuOpen(false)}>Entertainment</Link>
        </div>

        {/* Search bar */}
        <div className="search">
          <input
            type="text"
            placeholder="Search news..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </nav>

      {/* Search results */}
      {articles.length > 0 && (
        <div className="results">
          {articles.map((article, index) => (
            <div key={index} className="card">
              {article.urlToImage && (
                <img src={article.urlToImage} alt={article.title} className="card-image" />
              )}
              <div className="card-content">
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  <button>Read More</button>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Navbar;
