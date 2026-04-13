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
        </Routes>
        <Footer />
        </>
    )
}

export default App;