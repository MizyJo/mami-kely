import './App.css'
import NavBar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Platforms from './components/Platforms'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Gallery from './components/Gallery'


function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Gallery />
      <Services />
      <HowItWorks />
      <Contact />
      <Footer />
    </>
  )
}

export default App