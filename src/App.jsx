import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Navbar from './Components/JSX/Navbar';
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
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/hero" element={<Hero />} />
            <Route path="/education" element={<Education />} />
            <Route path="/general" element={<General />} />
            <Route path="/health" element={<Health />} />
            <Route path="/politics" element={<Politics />} />
            <Route path="/science" element={<Science />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/business" element={<Business />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/entertainment" element={<Entertainment />} />
        </Routes>
        <Footer />
        </BrowserRouter>
    )
}

export default App;