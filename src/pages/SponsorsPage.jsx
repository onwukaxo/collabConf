import { useScrollReveal } from '../hooks/useScrollReveal'
import Sponsors from '../components/Sponsors'

export default function SponsorsPage() {
  useScrollReveal()

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-navy-950">
      <Sponsors />
    </main>
  )
}
