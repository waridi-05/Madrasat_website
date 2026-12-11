import { Home } from '#/features/home/components/Home'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
      <Home />
  )
}
