import { useScrollReveal } from '../hooks/useScrollReveal'
import FAQ from '../components/FAQ'

export default function FAQPage() {
  useScrollReveal()

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-navy-950">
      <FAQ />
    </main>
  )
}
