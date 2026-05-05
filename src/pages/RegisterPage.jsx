import { useScrollReveal } from '../hooks/useScrollReveal'
import Register from '../components/Register'

export default function RegisterPage() {
  useScrollReveal()

  return (
    <main className="pt-20 min-h-screen bg-white dark:bg-navy-950">
      <Register />
    </main>
  )
}
