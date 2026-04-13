# NewsHub - Premium News Application

A modern, responsive news aggregation platform built with React that delivers breaking news and in-depth coverage across multiple categories with a premium user experience.

## ![NewsHub Logo](https://img.shields.io/badge/NewsHub-Premium%20News%20Platform-d4af37?style=for-the-badge&logoColor=1a1a2e&labelColor=16213e)

## Overview

NewsHub is a sophisticated news aggregation application that provides users with access to the latest news from around the world. Featuring a premium dark theme with gold accents, the application offers an elegant and intuitive interface for browsing news across various categories including Technology, Business, Health, Sports, Science, Entertainment, Politics, and more.

## ![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square) ![React](https://img.shields.io/badge/react-19.2.0-61dafb?style=flat-square&logo=react) ![Vite](https://img.shields.io/badge/vite-7.3.1-646cff?style=flat-square&logo=vite)

## Features

### Core Functionality
- **Multi-category News Coverage**: Access news across 8+ categories
- **Real-time Updates**: Latest headlines and breaking stories
- **Search Functionality**: Find news articles by keywords
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Premium UI/UX**: Dark theme with gold accents and smooth animations

### Advanced Features
- **SEO Optimization**: Comprehensive meta tags and structured data
- **Newsletter Subscription**: Email signup for daily updates
- **Social Media Integration**: Share content across major platforms
- **Back-to-Top Navigation**: Smooth scrolling functionality
- **Loading States**: Elegant spinners and error handling
- **Local Storage**: Caching for improved performance

### Categories Available
- **General**: Breaking news and current events
- **Technology**: Latest tech innovations and gadget reviews
- **Business**: Market updates and economic trends
- **Health**: Medical research and wellness tips
- **Sports**: Match results and sports highlights
- **Science**: Research breakthroughs and discoveries
- **Entertainment**: Movies, music, and celebrity news
- **Politics**: Government decisions and policy updates
- **Education**: Academic developments and learning resources

## Technical Stack

### Frontend Technologies
- **React 19.2.0**: Modern React with latest features
- **Vite 7.3.1**: Fast build tool and development server
- **React Router DOM 7.13.0**: Client-side routing
- **React Icons 5.5.0**: Icon library

### Development Tools
- **ESLint 9.39.1**: Code quality and linting
- **GH Pages 6.3.0**: Static site deployment

### API Integration
- **News API**: Real-time news data aggregation
- **Environment Variables**: Secure API key management

## Project Structure

```
news-website/
src/
|-- Components/
|   |-- JSX/
|   |   |-- Navbar.jsx          # Navigation header with search
|   |   |-- Hero.jsx             # Category overview
|   |   |-- Footer.jsx           # Enhanced footer with newsletter
|   |   |-- SEO.jsx              # Dynamic SEO management
|   |   |-- [Category].jsx       # Category-specific components
|   |-- CSS/
|       |-- Navbar.css          # Navigation styling
|       |-- Hero.css            # Hero section styling
|       |-- Footer.css          # Footer styling
|       |-- [Category].css      # Category-specific styling
|-- App.jsx                     # Main application component
|-- main.jsx                    # Application entry point
|-- index.css                   # Global styles and variables
public/
|-- index.html                  # SEO-optimized HTML template
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- News API key (free registration at [newsapi.org](https://newsapi.org))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/SIMON-cloud-tech/News.git
cd News
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
VITE_NEWS_API_KEY=your_news_api_key_here
```

4. **Start development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality
- `npm run predeploy` - Prepare for deployment
- `npm run deploy` - Deploy to GitHub Pages

## Configuration

### Environment Variables
- `VITE_NEWS_API_KEY`: Your News API key (required)

### Customization
The application uses CSS custom properties for consistent theming:
```css
:root {
  --primary-dark: #1a1a2e;
  --secondary-dark: #16213e;
  --accent-dark: #0f3460;
  --gold-primary: #d4af37;
  --gold-secondary: #f4e4bc;
  --text-primary: #e8e8e8;
  --text-secondary: #b8b8b8;
}
```

## SEO Implementation

The application features comprehensive SEO optimization:

### Meta Tags
- Dynamic title and description per route
- Open Graph tags for social sharing
- Twitter Card integration
- Canonical URLs and structured data

### Structured Data
- JSON-LD markup for news organization
- Article schema for individual news items
- Breadcrumb navigation schema

## Performance Features

### Caching Strategy
- Local storage for article caching
- Component-level state management
- Optimized re-renders with React hooks

### Loading Optimization
- Lazy loading for images
- Skeleton screens for better perceived performance
- Error boundaries for graceful error handling

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Code Quality

The project follows strict code quality standards:
- ESLint configuration for consistent code style
- React best practices and hooks usage
- Component-based architecture
- Responsive design principles

## Deployment

### Development/Demo Mode (GitHub Pages)
The current setup works with demo data on GitHub Pages:

1. **Automatic Deployment**
```bash
npm run deploy
```

2. **Manual Deployment**
```bash
npm run build
npm run predeploy
```

### Production Deployment (Live API Data)

#### Option 1: Backend Proxy Server (Recommended)
```bash
# 1. Create backend server (examples/server-proxy.js)
npm install express cors dotenv

# 2. Deploy to hosting service
# Heroku, DigitalOcean, AWS, Railway

# 3. Update frontend API calls to use proxy
# See examples/production-api-utility.js
```

#### Option 2: Serverless Functions (Easiest)
```bash
# 1. Deploy to Vercel/Netlify
# 2. Create API routes (examples/serverless-function.js)
# 3. Store API keys in platform environment variables
```

#### Option 3: Third-party API Services
```bash
# Use services like RapidAPI or API Gateway
# They handle API key management and proxying
```

### Environment Variables for Production
```bash
# NEVER commit API keys to git
# Store in platform environment variables:

# Vercel/Netlify Dashboard:
# NEWS_API_KEY=your_actual_api_key

# Heroku:
# heroku config:set NEWS_API_KEY=your_actual_api_key

# AWS/Railway:
# Use platform's environment variables section
```

## API Usage

The application integrates with the News API for real-time news data:

### Endpoints Used
- `/top-headlines` - Breaking news by category
- `/everything` - Search functionality

### Rate Limits
- Free tier: 1,000 requests per day
- Consider upgrading for higher traffic applications

## Security Considerations

- API keys managed through environment variables
- Input sanitization for search functionality
- Secure external link handling
- XSS prevention through React's built-in protections

## Future Enhancements

### Planned Features
- [ ] User authentication and personalization
- [ ] Bookmark/favorite articles
- [ ] Dark/light theme toggle
- [ ] Offline reading mode
- [ ] Push notifications
- [ ] Multi-language support

### Technical Improvements
- [ ] TypeScript migration
- [ ] Progressive Web App (PWA)
- [ ] Server-side rendering (SSR)
- [ ] Advanced caching strategies

## Troubleshooting

### Common Issues

**API Key Not Working**
- Verify your News API key is valid
- Check environment variable naming (must start with `VITE_`)
- Ensure `.env` file is in root directory

**Build Fails**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for ESLint errors: `npm run lint`

**Deployment Issues**
- Verify GitHub Pages is enabled in repository settings
- Check `homepage` field in package.json
- Ensure build output is in `dist/` directory

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [News API](https://newsapi.org/) for providing news data
- [React Icons](https://react-icons.github.io/react-icons/) for icon library
- [Vite](https://vite.dev/) for the build tool
- The open-source community for inspiration and tools

## Contact

- **Project Maintainer**: Simon Mwangangi
- **Email**: simonmbithi143@gmail.com
- **GitHub**: [@SIMON-cloud-tech](https://github.com/SIMON-cloud-tech)
- **Live Demo**: [https://SIMON-cloud-tech.github.io/News/](https://SIMON-cloud-tech.github.io/News/)

---

**NewsHub** - Your Premium Source for Breaking News and In-Depth Analysis
