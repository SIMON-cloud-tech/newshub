import {Route, Routes} from 'react-router-dom';
import Navbar from './Components/JSX/Navbar';
import SEO from './Components/JSX/SEO';
import Education from './Components/JSX/Education';
import Hero from './Components/JSX/Hero';
import General from './Components/JSX/General';
import Health from './Components/JSX/Health';
import Politics from './Components/JSX/Politics';
import Science from './Components/JSX/Science';
import Sports from './Components/JSX/Sports';
import Business from './Components/JSX/Business';
import Technology from './Components/JSX/Technology';
import Footer from './Components/JSX/Footer'; 
import Entertainment from './Components/JSX/Entertainment';
import World from './Components/JSX/World';
import Economy from './Components/JSX/Economy';
import Culture from './Components/JSX/Culture';
import Lifestyle from './Components/JSX/Lifestyle';
import Opinion from './Components/JSX/Opinion';
import Podcasts from './Components/JSX/Podcasts';
import Videos from './Components/JSX/Videos';


 function App(){
    return(
        <>
        <SEO />
        <Navbar />
        <Routes>
            <Route path="/" element={
                <>
                    <SEO 
                        title="NewsHub - Your Daily Source for Breaking News & Updates" 
                        description="Stay informed with the latest breaking news, politics, technology, business, health, sports, and entertainment stories from around the world."
                        keywords="news, breaking news, politics, technology, business, health, sports, entertainment, current events, world news"
                    />
                    <Hero />
                </>
            } />
            <Route path="/hero" element={
                <>
                    <SEO 
                        title="Explore News Categories - NewsHub" 
                        description="Discover breaking news across technology, business, health, sports, entertainment, and more categories."
                        keywords="news categories, breaking news, technology news, business news, health news"
                    />
                    <Hero />
                </>
            } />
            <Route path="/education" element={
                <>
                    <SEO 
                        title="Education News - Latest Updates & Insights" 
                        description="Stay updated with the latest education news, policy changes, and academic developments."
                        keywords="education, schools, universities, students, teachers, academic news"
                    />
                    <Education />
                </>
            } />
            <Route path="/general" element={
                <>
                    <SEO 
                        title="General News - Breaking Stories & Current Events" 
                        description="Read the latest general news and current events from around the world."
                        keywords="general news, current events, world news, breaking stories"
                    />
                    <General />
                </>
            } />
            <Route path="/health" element={
                <>
                    <SEO 
                        title="Health News - Medical Updates & Wellness Tips" 
                        description="Get the latest health news, medical research, and wellness tips for a healthier life."
                        keywords="health, medical news, wellness, healthcare, medicine"
                    />
                    <Health />
                </>
            } />
            <Route path="/politics" element={
                <>
                    <SEO 
                        title="Politics News - Government & Policy Updates" 
                        description="Follow the latest political news, government decisions, and policy changes worldwide."
                        keywords="politics, government, policy, elections, political news"
                    />
                    <Politics />
                </>
            } />
            <Route path="/science" element={
                <>
                    <SEO 
                        title="Science News - Research & Discoveries" 
                        description="Explore the latest scientific discoveries, research breakthroughs, and innovations."
                        keywords="science, research, discoveries, innovation, scientific news"
                    />
                    <Science />
                </>
            } />
            <Route path="/sports" element={
                <>
                    <SEO 
                        title="Sports News - Latest Scores & Highlights" 
                        description="Get the latest sports news, match results, and highlights from your favorite teams."
                        keywords="sports, football, basketball, soccer, athletics, sports news"
                    />
                    <Sports />
                </>
            } />
            <Route path="/business" element={
                <>
                    <SEO 
                        title="Business News - Market Updates & Economy" 
                        description="Stay informed with the latest business news, market updates, and economic trends."
                        keywords="business, economy, finance, stocks, market news"
                    />
                    <Business />
                </>
            } />
            <Route path="/technology" element={
                <>
                    <SEO 
                        title="Technology News - Latest Tech Updates & Innovations" 
                        description="Discover the latest technology news, gadget reviews, and innovations in tech."
                        keywords="technology, tech news, gadgets, innovation, software"
                    />
                    <Technology />
                </>
            } />
            <Route path="/entertainment" element={
                <>
                    <SEO 
                        title="Entertainment News - Movies, Music & Celebrity Updates" 
                        description="Get the latest entertainment news, movie reviews, music releases, and celebrity updates."
                        keywords="entertainment, movies, music, celebrities, showbiz"
                    />
                    <Entertainment />
                </>
            } />
            <Route path="/world" element={
                <>
                    <SEO 
                        title="World News - Global Updates & International Stories" 
                        description="Stay informed with the latest world news, global events, and international stories."
                        keywords="world news, international, global events, foreign affairs"
                    />
                    <World />
                </>
            } />
            <Route path="/economy" element={
                <>
                    <SEO 
                        title="Economy News - Financial Markets & Economic Updates" 
                        description="Get the latest economy news, financial market updates, and economic analysis."
                        keywords="economy, finance, markets, economic news, financial updates"
                    />
                    <Economy />
                </>
            } />
            <Route path="/culture" element={
                <>
                    <SEO 
                        title="Culture & Arts - Art, Music, Literature & Cultural Events" 
                        description="Explore the latest in culture, arts, music, literature, and cultural events worldwide."
                        keywords="culture, arts, music, literature, cultural events, exhibitions"
                    />
                    <Culture />
                </>
            } />
            <Route path="/lifestyle" element={
                <>
                    <SEO 
                        title="Lifestyle & Wellness - Health, Fitness & Living Tips" 
                        description="Discover lifestyle tips, wellness advice, health trends, and living inspiration."
                        keywords="lifestyle, wellness, health, fitness, living tips, self-care"
                    />
                    <Lifestyle />
                </>
            } />
            <Route path="/opinion" element={
                <>
                    <SEO 
                        title="Opinion & Analysis - Expert Views & Commentary" 
                        description="Read expert opinions, analysis, and commentary on current events and important issues."
                        keywords="opinion, analysis, commentary, expert views, editorial, perspective"
                    />
                    <Opinion />
                </>
            } />
            <Route path="/podcasts" element={
                <>
                    <SEO 
                        title="Podcasts & Audio - Audio Content & Shows" 
                        description="Listen to our latest podcasts, audio shows, and exclusive audio content."
                        keywords="podcasts, audio, shows, listening, audio content, sound"
                    />
                    <Podcasts />
                </>
            } />
            <Route path="/videos" element={
                <>
                    <SEO 
                        title="Video Content - News Videos & Visual Stories" 
                        description="Watch the latest news videos, visual stories, and video content from around the world."
                        keywords="videos, video content, news videos, visual stories, multimedia"
                    />
                    <Videos />
                </>
            } />
        </Routes>
        <Footer />
        </>
    )
}

export default App;