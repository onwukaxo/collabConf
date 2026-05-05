import Hero from '../components/Hero'
import PartnerSlider from '../components/PartnerSlider'
import About from '../components/About'
import HomeCarousel from '../components/HomeCarousel'
import Register from '../components/Register'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Home() {
  useScrollReveal()

  return (
    <main>
      <Hero />
      <PartnerSlider />
      <About isSummary />
      <HomeCarousel />
      <Register />
    </main>
  )
}
