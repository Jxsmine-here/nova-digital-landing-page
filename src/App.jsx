import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import "./App.css";
import "./css/Navbar.css";
import "./css/Hero.css";
import "./css/Services.css";
import "./css/About.css";
import "./css/Stats.css";
import "./css/Testimonials.css";
import "./css/Contact.css";
import "./css/Responsive.css";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App