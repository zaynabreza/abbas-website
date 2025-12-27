'use client';

import Link from 'next/link';

const favoriteGames = [
  { name: 'Minecraft', emoji: '⛏️', description: 'Build and explore!', color: 'from-green-400 to-green-600' },
  { name: 'Racing Games', emoji: '🏎️', description: 'Fast cars and tracks!', color: 'from-red-400 to-red-600' },
  { name: 'Dinosaur Games', emoji: '🦖', description: 'Roar like a T-Rex!', color: 'from-yellow-400 to-yellow-600' },
  { name: 'Pokemon Games', emoji: '🐉', description: 'Catch them all!', color: 'from-green-400 to-green-600' },
  { name: 'Adventure Games', emoji: '🗺️', description: 'Explore new worlds!', color: 'from-purple-400 to-purple-600' },
  { name: 'Action Games', emoji: '⚡', description: 'Exciting adventures!', color: 'from-orange-400 to-orange-600' },
];

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6 text-orange-600 hover:text-orange-700 font-bold text-lg">
            ← Back to Home
          </Link>
          <h1 className="text-6xl md:text-7xl font-bold text-orange-600 mb-4">
            🎮 My Favorite Games 🎮
          </h1>
          <p className="text-2xl text-orange-700">All the awesome games I love to play!</p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteGames.map((game, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500 text-center"
            >
              <div className="text-8xl mb-4 animate-bounce-slow" style={{ animationDelay: `${index * 0.1}s` }}>
                {game.emoji}
              </div>
              <h2 className="text-3xl font-bold text-orange-700 mb-3">{game.name}</h2>
              <p className="text-lg text-orange-600">{game.description}</p>
            </div>
          ))}
        </div>

        {/* Special Minecraft Section */}
        <div className="mt-12 bg-gradient-to-r from-green-400 to-green-600 rounded-3xl p-8 shadow-2xl border-4 border-green-500">
          <div className="text-center">
            <div className="text-9xl mb-4">⛏️</div>
            <h2 className="text-5xl font-bold text-white mb-4">Minecraft is the BEST!</h2>
            <p className="text-2xl text-white/90">I love building houses, mining diamonds, and fighting creepers!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

