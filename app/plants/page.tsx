'use client';

import Link from 'next/link';

const favoritePlants = [
  { name: 'Tulips', emoji: '🌷', description: 'Colorful and beautiful spring flowers!' },
  { name: 'Roses', emoji: '🌹', description: 'Elegant and fragrant blooms!' },
  { name: 'Cherry Blossom Trees', emoji: '🌸', description: 'Stunning pink flowers in spring!' },
  { name: 'Apple Trees', emoji: '🍎', description: 'Beautiful blossoms and delicious fruit!' },
  { name: 'Plum Trees', emoji: '🍑', description: 'Pretty flowers and sweet plums!' },
  { name: 'Magnolias', emoji: '🌺', description: 'Large, fragrant, and stunning!' },
  { name: 'Lilies', emoji: '💐', description: 'Elegant and graceful flowers!' },
];

export default function PlantsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6 text-orange-600 hover:text-orange-700 font-bold text-lg">
            ← Back to Home
          </Link>
          <h1 className="text-6xl md:text-7xl font-bold text-orange-600 mb-4">
            🌿 My Favorite Plants 🌿
          </h1>
          <p className="text-2xl text-orange-700">All the beautiful plants I love!</p>
        </div>

        {/* Plants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoritePlants.map((plant, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500 text-center"
            >
              <div className="text-7xl mb-4 animate-bounce-slow" style={{ animationDelay: `${index * 0.1}s` }}>
                {plant.emoji}
              </div>
              <h2 className="text-2xl font-bold text-orange-700 mb-2">{plant.name}</h2>
              <p className="text-orange-600">{plant.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

