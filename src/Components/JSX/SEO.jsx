import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function SEO({ title, description, keywords, type = 'website', image }) {
  const location = useLocation();

  useEffect(() => {
    // Update document title
    document.title = title || 'NewsHub - Your Daily Source for Breaking News & Updates';

    // Update or create meta tags
    const updateMetaTag = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`) || 
                document.querySelector(`meta[property="${name}"]`);
      
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(name.startsWith('og:') || name.startsWith('twitter:') ? 'property' : 'name', name);
        document.head.appendChild(tag);
      }
      
      tag.setAttribute('content', content);
    };

    // Update meta tags
    updateMetaTag('description', description || 'Stay informed with the latest breaking news, politics, technology, business, health, sports, and entertainment stories from around the world.');
    updateMetaTag('keywords', keywords || 'news, breaking news, politics, technology, business, health, sports, entertainment, current events, world news');
    updateMetaTag('og:title', title || 'NewsHub - Your Daily Source for Breaking News & Updates');
    updateMetaTag('og:description', description || 'Stay informed with the latest breaking news, politics, technology, business, health, sports, and entertainment stories from around the world.');
    updateMetaTag('og:url', `https://SIMON-cloud-tech.github.io/news--website${location.pathname}`);
    updateMetaTag('og:type', type);
    updateMetaTag('og:image', image || 'https://SIMON-cloud-tech.github.io/news--website/og-image.jpg');
    updateMetaTag('twitter:title', title || 'NewsHub - Your Daily Source for Breaking News & Updates');
    updateMetaTag('twitter:description', description || 'Stay informed with the latest breaking news, politics, technology, business, health, sports, and entertainment stories from around the world.');
    updateMetaTag('twitter:image', image || 'https://SIMON-cloud-tech.github.io/news--website/og-image.jpg');

    // Update canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `https://SIMON-cloud-tech.github.io/news--website${location.pathname}`);

    // Add structured data for news articles
    if (type === 'article') {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": title,
        "description": description,
        "url": `https://SIMON-cloud-tech.github.io/news--website${location.pathname}`,
        "image": image,
        "datePublished": new Date().toISOString(),
        "author": {
          "@type": "Organization",
          "name": "NewsHub"
        },
        "publisher": {
          "@type": "Organization",
          "name": "NewsHub",
          "logo": {
            "@type": "ImageObject",
            "url": "https://SIMON-cloud-tech.github.io/news--website/logo.png"
          }
        }
      };

      let scriptTag = document.querySelector('script[type="application/ld+json"][data-dynamic="true"]');
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('type', 'application/ld+json');
        scriptTag.setAttribute('data-dynamic', 'true');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    }
  }, [title, description, keywords, type, image, location.pathname]);

  return null; // This component doesn't render anything
}

export default SEO;
