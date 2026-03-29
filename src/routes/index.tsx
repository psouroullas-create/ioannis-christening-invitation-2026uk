import { createFileRoute } from '@tanstack/react-router'
import FlipCardApp from '../components/FlipCard'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <FlipCardApp />
}
