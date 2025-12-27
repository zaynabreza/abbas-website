'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import pikachuImg from './pokemons/pikachu.png';
import charmanderImg from './pokemons/charmander.png';
import piplupImg from './pokemons/piplup.png';
import pokeballImg from './pokemons/pokeball.png';
import ashpikachuImg from './pokemons/ashpikachu.png';
import eveeImg from './pokemons/evee.png';
import jolteonImg from './pokemons/jolteon.png';
import mewtwoImg from './pokemons/mewtwo.png';
import minecraftSwordImg from './pokemons/Enchanted_Netherite_Sword.gif';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 relative overflow-hidden">
      {/* Floating Pokemon & Minecraft Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 animate-float" style={{ animationDelay: '0s' }}>
          <Image src={ashpikachuImg} alt="Ash's Pikachu" width={80} height={80} className="w-14 h-14 md:w-20 md:h-20" />
        </div>
        <div className="absolute top-20 right-20 animate-float" style={{ animationDelay: '0.5s' }}>
          <Image src={eveeImg} alt="Eevee" width={80} height={80} className="w-14 h-14 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-20 left-20 animate-float" style={{ animationDelay: '1s' }}>
          <Image src={jolteonImg} alt="Jolteon" width={80} height={80} className="w-14 h-14 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-10 right-10 animate-float" style={{ animationDelay: '1.5s' }}>
          <Image src={mewtwoImg} alt="Mewtwo" width={80} height={80} className="w-14 h-14 md:w-20 md:h-20" />
        </div>
        <div className="absolute top-1/3 left-5 animate-bounce-slow" style={{ animationDelay: '0.3s' }}>
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute top-1/4 right-5 animate-bounce-slow" style={{ animationDelay: '0.8s' }}>
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute bottom-1/3 right-5 animate-bounce-slow" style={{ animationDelay: '1.2s' }}>
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute bottom-1/4 left-5 animate-bounce-slow" style={{ animationDelay: '1.7s' }}>
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-spin-slow">
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute bottom-1/2 right-1/4 animate-spin-slow" style={{ animationDelay: '2s' }}>
          <Image src={minecraftSwordImg} alt="Minecraft Sword" width={40} height={40} className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="absolute top-1/6 left-1/3 animate-float" style={{ animationDelay: '0.2s' }}>
          <Image src={pikachuImg} alt="Pikachu" width={70} height={70} className="w-12 h-12 md:w-20 md:h-20" />
        </div>
        <div className="absolute top-2/3 right-1/3 animate-float" style={{ animationDelay: '0.7s' }}>
          <Image src={charmanderImg} alt="Charmander" width={70} height={70} className="w-12 h-12 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-1/6 left-1/2 animate-float" style={{ animationDelay: '1.3s' }}>
          <Image src={piplupImg} alt="Piplup" width={70} height={70} className="w-12 h-12 md:w-20 md:h-20" />
        </div>
        <div className="absolute top-1/4 left-2/3 animate-bounce-slow" style={{ animationDelay: '0.4s' }}>
          <Image src={pokeballImg} alt="Pokeball" width={45} height={45} className="w-9 h-9 md:w-12 md:h-12" />
        </div>
        <div className="absolute bottom-1/3 left-1/5 animate-bounce-slow" style={{ animationDelay: '1.6s' }}>
          <Image src={pokeballImg} alt="Pokeball" width={45} height={45} className="w-9 h-9 md:w-12 md:h-12" />
        </div>
      </div>
      
      <div className={`text-center space-y-8 transition-all duration-1000 relative z-10 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Main Title */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold text-orange-600 drop-shadow-lg">
            Welcome to
          </h1>
          <h2 className="text-7xl md:text-9xl font-extrabold text-orange-500 animate-bounce-slow">
            ABBAS
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-orange-700">
            Website! 🎉
          </h3>
        </div>

        {/* Pokemon & Minecraft Graphics */}
        <div className="relative w-full max-w-6xl mx-auto mt-8 mb-8">
          {/* Pokemon Section */}
          <div className="flex justify-center items-center gap-6 md:gap-10 mb-6">
            <div className="animate-bounce-slow" style={{ animationDelay: '0s' }} title="Pikachu">
              <Image src={pikachuImg} alt="Pikachu" width={72} height={72} className="w-12 h-12 md:w-20 md:h-20" />
            </div>
            <div className="animate-bounce-slow" style={{ animationDelay: '0.2s' }} title="Charmander">
              <Image src={charmanderImg} alt="Charmander" width={72} height={72} className="w-12 h-12 md:w-20 md:h-20" />
            </div>
            <div className="animate-bounce-slow" style={{ animationDelay: '0.4s' }} title="Piplup">
              <Image src={piplupImg} alt="Piplup" width={72} height={72} className="w-12 h-12 md:w-20 md:h-20" />
            </div>
            <div className="animate-bounce-slow" style={{ animationDelay: '0.6s' }} title="Pokeball">
              <Image src={pokeballImg} alt="Pokeball" width={72} height={72} className="w-12 h-12 md:w-20 md:h-20" />
            </div>
          </div>
          
          {/* Minecraft Section */}
          <div className="flex justify-center items-center gap-4">
            <div className="animate-bounce-slow" style={{ animationDelay: '0.1s' }}>
              <Image src={minecraftSwordImg} alt="Minecraft Sword" width={48} height={48} className="w-8 h-8 md:w-10 md:h-10" />
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-4xl">
          <Link 
            href="/foods" 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500"
          >
            <div className="text-5xl mb-3">🍕</div>
            <h3 className="text-2xl font-bold text-orange-700">Favorite Foods</h3>
            <p className="text-orange-600 mt-2">Check out what I love to eat!</p>
          </Link>

          <Link 
            href="/games" 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500"
          >
            <div className="text-5xl mb-3">🎮</div>
            <h3 className="text-2xl font-bold text-orange-700">Favorite Games</h3>
            <p className="text-orange-600 mt-2">My awesome game collection!</p>
          </Link>

          <Link 
            href="/pictures" 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500"
          >
            <div className="text-5xl mb-3">📸</div>
            <h3 className="text-2xl font-bold text-orange-700">Pictures</h3>
            <p className="text-orange-600 mt-2">Cool photos and memories!</p>
          </Link>

          <Link 
            href="/notes" 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500"
          >
            <div className="text-5xl mb-3">💬</div>
            <h3 className="text-2xl font-bold text-orange-700">Notes</h3>
            <p className="text-orange-600 mt-2">Leave a message for Abbas!</p>
          </Link>

          <Link 
            href="/plants" 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-orange-300 hover:border-orange-500"
          >
            <div className="text-5xl mb-3">🌿</div>
            <h3 className="text-2xl font-bold text-orange-700">Favorite Plants</h3>
            <p className="text-orange-600 mt-2">Check out my favorite plants!</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

