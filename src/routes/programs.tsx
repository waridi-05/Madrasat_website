import { Programs } from '#/features/programs/Programs'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/programs')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div>
    <Programs />
  </div>
  )
}
