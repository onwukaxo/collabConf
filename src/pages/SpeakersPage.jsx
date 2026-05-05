import { useScrollReveal } from '../hooks/useScrollReveal'
import Speakers from '../components/Speakers'

export default function SpeakersPage() {
  useScrollReveal()

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-navy-950">
      <Speakers />
    </main>
  )
}
