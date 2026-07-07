import React, { useState, useEffect } from 'react';
import '../CSS/Education.css'; 
import { fetchNews, getApiStatus } from '../../utils/api';
import { FaPlay, FaTimes, FaExternalLinkAlt } from 'react-icons/fa'; 

function Videos() {
  const [articles, setArticles] = useState([]); 
  const [error, setError] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState(null);

  useEffect(() => { 
    const localKey = "videosArticles"; 
    const cached = localStorage.getItem(localKey);
    
    if (cached) { 
      setArticles(JSON.parse(cached)); 
      setLoading(false);
      return; 
    }

    const fetchArticles = async () => { 
      try { 
        const apiStatus = getApiStatus();
        const data = await fetchNews('sports');
        setArticles(data.articles || []);
        
        if (apiStatus.hasApiKey) {
          localStorage.setItem(localKey, JSON.stringify(data.articles));
        } else {
          setError("Demo Mode: Using sample data. Add API key for live video content.");
        }
      } catch (err) { 
        console.error(err); 
        setError("Could not load video content"); 
      } finally {
        setLoading(false);
      }
    };
    fetchArticles(); 
  }, []);
  
  const openVideoModal = (article) => {
    setSelectedVideo(article);
    setIsModalOpen(true);
    setVideoError(null);
    setVideoLoading(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    setVideoError(null);
    setVideoLoading(false);
    document.body.style.overflow = 'unset';
  };

  const openExternalLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getVideoUrl = (article) => {
    // Check if article has video content
    if (article.url) {
      // Check for YouTube URLs
      if (article.url.includes('youtube.com') || article.url.includes('youtu.be')) {
        return article.url;
      }
      // Check for Vimeo URLs
      if (article.url.includes('vimeo.com')) {
        return article.url;
      }
      // Check for direct video file extensions
      if (article.url.match(/\.(mp4|webm|ogg|avi|mov)$/i)) {
        return article.url;
      }
      // Check if article mentions video in title or description
      if (article.title && article.title.toLowerCase().includes('video')) {
        return article.url;
      }
      if (article.description && article.description.toLowerCase().includes('video')) {
        return article.url;
      }
    }
    // Return null if no video content found
    return null;
  };

  const handleVideoLoad = () => {
    setVideoLoading(false);
  };

  const handleVideoError = () => {
    setVideoLoading(false);
    setVideoError('Unable to load video. This may not be a video file. Click "Watch Full Video" to view on original source.');
  };

  const getYouTubeId = (url) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : false;
  };

  const getVimeoId = (url) => {
    const regExp = /https?:\/\/(www\.)?vimeo.com\/(\d+)(\/)?/;
    const match = url.match(regExp);
    return match ? match[2] : false;
  };

  const visibleData = showAll ? articles : articles.slice(0, 3);

  if (loading) return (
    <div className="spinner-container">
      <div className="spinner">
        <div></div>
        <div></div>
        <div></div>
        </div>
      <p>Loading Videos...</p>
    </div>
  );

  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <section className="education-container">
        <h2>Video Content</h2>
        <div className="show-more">
          <button onClick={() => setShowAll(prev => !prev)}>
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
        <div className="education-grid">
          {visibleData.map((article, index) => {
            const videoUrl = getVideoUrl(article);
            return (
              <div key={index} className="education-card video-card">
                <div className="video-thumbnail-container">
                  {article.urlToImage && (
                    <img 
                      src={article.urlToImage} 
                      alt={article.title} 
                      className="video-thumbnail"
                    />
                  )}
                  {videoUrl && (
                    <div className="video-play-overlay">
                      <button 
                        className="video-play-button"
                        onClick={() => openVideoModal(article)}
                        aria-label="Play video"
                      >
                        <FaPlay />
                      </button>
                    </div>
                  )}
                </div>
                <div className="video-content">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <div className="video-actions">
                    {videoUrl ? (
                      <button 
                        className="video-action-btn primary"
                        onClick={() => openVideoModal(article)}
                      >
                        <FaPlay /> Watch Now
                      </button>
                    ) : (
                      <button 
                        className="video-action-btn secondary"
                        onClick={() => openExternalLink(article.url)}
                      >
                        <FaExternalLinkAlt /> Read Article
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Video Modal */}
      {isModalOpen && selectedVideo && (
        <div className="video-modal-overlay" onClick={closeModal}>
          <div 
            className="video-modal-content" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal-header">
              <h3>{selectedVideo.title}</h3>
              <button 
                className="video-modal-close" 
                onClick={closeModal}
                aria-label="Close video"
              >
                <FaTimes />
              </button>
            </div>
            <div className="video-modal-body">
              {selectedVideo.urlToImage && (
                <div className="video-player-container">
                  {videoError ? (
                    <div className="video-error-container">
                      <div className="video-error-message">
                        <p>{videoError}</p>
                        <button 
                          className="video-player-btn primary"
                          onClick={() => openExternalLink(selectedVideo.url)}
                        >
                          <FaExternalLinkAlt /> Watch Full Video
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {(() => {
                        const videoUrl = getVideoUrl(selectedVideo);
                        if (!videoUrl) {
                          return (
                            <div className="video-error-container">
                              <div className="video-error-message">
                                <p>No video content found in this article.</p>
                                <button 
                                  className="video-player-btn primary"
                                  onClick={() => openExternalLink(selectedVideo.url)}
                                >
                                  <FaExternalLinkAlt /> Read Article
                                </button>
                              </div>
                            </div>
                          );
                        }
                        
                        if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
                          return (
                            <div className="video-embed-container">
                              <iframe
                                src={`https://www.youtube.com/embed/${getYouTubeId(videoUrl)}`}
                                title={selectedVideo.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="video-iframe"
                                onLoad={handleVideoLoad}
                                onError={handleVideoError}
                              />
                            </div>
                          );
                        }
                        
                        if (videoUrl.includes('vimeo.com')) {
                          return (
                            <div className="video-embed-container">
                              <iframe
                                src={`https://player.vimeo.com/video/${getVimeoId(videoUrl)}`}
                                title={selectedVideo.title}
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                                className="video-iframe"
                                onLoad={handleVideoLoad}
                                onError={handleVideoError}
                              />
                            </div>
                          );
                        }
                        
                        // For direct video files
                        return (
                          <video
                            className="video-player"
                            controls
                            preload="metadata"
                            onLoadStart={() => setVideoLoading(true)}
                            onCanPlay={handleVideoLoad}
                            onError={handleVideoError}
                          >
                            <source src={videoUrl} type="video/mp4" />
                            <source src={videoUrl.replace('.mp4', '.webm')} type="video/webm" />
                            Your browser does not support the video tag.
                          </video>
                        );
                      })()}
                      {videoLoading && (
                        <div className="video-loading-overlay">
                          <div className="video-spinner"></div>
                          <p>Loading video...</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
              <div className="video-description">
                <p>{selectedVideo.description}</p>
                <p className="video-source">
                  Source: <a href={selectedVideo.url} target="_blank" rel="noopener noreferrer">
                    {new URL(selectedVideo.url).hostname}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Videos;
