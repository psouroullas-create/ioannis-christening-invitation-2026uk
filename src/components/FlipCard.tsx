import { useState } from 'react'

interface FlipCardData {
  id: number
  front: string
  back: string
  category: string
}

const defaultCards: FlipCardData[] = [
  { id: 1, front: 'What is React?', back: 'A JavaScript library for building user interfaces, developed by Meta.', category: 'Frontend' },
  { id: 2, front: 'What is TypeScript?', back: 'A strongly typed superset of JavaScript that compiles to plain JavaScript.', category: 'Language' },
  { id: 3, front: 'What is Tailwind CSS?', back: 'A utility-first CSS framework for rapidly building custom user interfaces.', category: 'Styling' },
  { id: 4, front: 'What is Vite?', back: 'A fast build tool and dev server for modern web projects using native ES modules.', category: 'Tooling' },
  { id: 5, front: 'What is TanStack Router?', back: 'A type-safe, framework-agnostic routing library for React applications.', category: 'Routing' },
  { id: 6, front: 'What is Netlify?', back: 'A cloud platform for deploying and hosting web projects with CI/CD, serverless functions, and edge computing.', category: 'Deployment' },
]

function FlipCardItem({ card }: { card: FlipCardData }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="cursor-pointer"
      style={{ perspective: '1000px', width: '100%', height: '200px' }}
      onClick={() => setFlipped((f) => !f)}
      aria-label={`Flip card: ${card.front}`}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transition: 'transform 0.6s',
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex flex-col items-center justify-center p-6 shadow-lg"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-200 mb-3">
            {card.category}
          </span>
          <p className="text-white text-center text-lg font-semibold leading-snug">
            {card.front}
          </p>
          <span className="mt-4 text-indigo-300 text-xs">Click to reveal</span>
        </div>

        {/* Back */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 rounded-2xl bg-white flex flex-col items-center justify-center p-6 shadow-lg border border-indigo-100"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">
            Answer
          </span>
          <p className="text-gray-700 text-center text-base leading-relaxed">
            {card.back}
          </p>
          <span className="mt-4 text-indigo-300 text-xs">Click to flip back</span>
        </div>
      </div>
    </div>
  )
}

export default function FlipCardApp() {
  const [cards] = useState<FlipCardData[]>(defaultCards)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Flash Cards</h1>
          <p className="text-gray-500 text-lg">Click any card to reveal the answer</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <FlipCardItem key={card.id} card={card} />
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-10">
          {cards.length} cards · Click to flip
        </p>
      </div>
    </div>
  )
}
