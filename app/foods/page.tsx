'use client';

import Link from 'next/link';

const favoriteFoods = [
  { name: 'Pizza', emoji: '🍕', description: 'Cheesy and delicious!' },
  { name: 'Chicken Nuggets', emoji: '🍗', description: 'Crispy and golden!' },
  { name: 'French Fries', emoji: '🍟', description: 'Perfectly crispy!' },
  { name: 'Ice Cream', emoji: '🍦', description: 'Sweet and cold!' },
  { name: 'Spaghetti', emoji: '🍝', description: 'Yummy noodles!' },
  { name: 'Burgers', emoji: '🍔', description: 'Big and tasty!' },
  { name: 'Chocolate', emoji: '🍫', description: 'From white chocolate to dark chocolate!' },
  { name: 'Fruit', emoji: '🍎', description: 'Healthy and yummy!' },
  { name: 'Candy', emoji: '🍬', description: 'Sweet and yummy!' },
];

export default function FoodsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6 text-orange-600 hover:text-orange-700 font-bold text-lg">
            ← Back to Home
          </Link>
          <h1 className="text-6xl md:text-7xl font-bold text-orange-600 mb-4">
            🍕 My Favorite Foods 🍕
          </h1>
          <p className="text-2xl text-orange-700">All the yummy things I love to eat!</p>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteFoods.map((food, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500 text-center"
            >
              <div className="text-7xl mb-4 animate-bounce-slow" style={{ animationDelay: `${index * 0.1}s` }}>
                {food.emoji}
              </div>
              <h2 className="text-2xl font-bold text-orange-700 mb-2">{food.name}</h2>
              <p className="text-orange-600">{food.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

