import { useScrollReveal } from '../hooks/useScrollReveal'
import Agenda from '../components/Agenda'

export default function AgendaPage() {
  useScrollReveal()

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-navy-950">
      <Agenda />
    </main>
  )
}
