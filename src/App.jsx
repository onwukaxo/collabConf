import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import SpeakersPage from './pages/SpeakersPage'
import AgendaPage from './pages/AgendaPage'
import SponsorsPage from './pages/SponsorsPage'
import FAQPage from './pages/FAQPage'
import ContactPage from './pages/ContactPage'
import RegisterPage from './pages/RegisterPage'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/speakers" element={<SpeakersPage />} />
        <Route path="/agenda" element={<AgendaPage />} />
        <Route path="/sponsors" element={<SponsorsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
