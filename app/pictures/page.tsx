'use client';

import Link from 'next/link';
import { useState } from 'react';

// Placeholder images - you can replace these with actual images
const pictureCategories = [
  {
    title: 'Dinosaurs 🦕',
    images: [
      { id: 1, emoji: '🦖', label: 'T-Rex' },
      { id: 2, emoji: '🦕', label: 'Brachiosaurus' },
      { id: 3, emoji: '🦎', label: 'Raptor' },
      { id: 4, emoji: '🐊', label: 'Spinosaurus' },
    ]
  },
  {
    title: 'Cars 🚗',
    images: [
      { id: 5, emoji: '🚗', label: 'Cool Car' },
      { id: 6, emoji: '🏎️', label: 'Race Car' },
      { id: 7, emoji: '🚙', label: 'SUV' },
      { id: 8, emoji: '🚓', label: 'Police Car' },
    ]
  },
  {
    title: 'Minecraft ⛏️',
    images: [
      { id: 9, emoji: '⛏️', label: 'Mining' },
      { id: 10, emoji: '🏠', label: 'My House' },
      { id: 11, emoji: '💎', label: 'Diamonds' },
      { id: 12, emoji: '🧱', label: 'Building' },
    ]
  },
];

export default function PicturesPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6 text-orange-600 hover:text-orange-700 font-bold text-lg">
            ← Back to Home
          </Link>
          <h1 className="text-6xl md:text-7xl font-bold text-orange-600 mb-4">
            📸 My Pictures 📸
          </h1>
          <p className="text-2xl text-orange-700">Check out my cool collection!</p>
        </div>

        {/* Picture Categories */}
        {pictureCategories.map((category, catIndex) => (
          <div key={catIndex} className="mb-12">
            <h2 className="text-4xl font-bold text-orange-700 mb-6 text-center">{category.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {category.images.map((image) => (
                <div
                  key={image.id}
                  onClick={() => setSelectedImage(selectedImage === image.id ? null : image.id)}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500 cursor-pointer text-center aspect-square flex flex-col items-center justify-center"
                >
                  <div className="text-8xl mb-4">{image.emoji}</div>
                  <p className="text-lg font-bold text-orange-700">{image.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Note about adding real images */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-4 border-orange-300 text-center">
          <p className="text-xl text-orange-700">
            💡 <strong>Tip:</strong> You can add real photos here by replacing the emojis with actual images!
          </p>
        </div>
      </div>
    </div>
  );
}

