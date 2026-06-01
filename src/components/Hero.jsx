import React from 'react';

const Hero = ({ onShopClick }) => {
    return (
        <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80"
                    alt="Boutique Interior"
                    className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/80 to-cream"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl">
                <h2 className="text-rose-gold text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in">Established 2024</h2>
                <h1 className="text-6xl md:text-8xl font-playfair text-gray-900 mb-6 drop-shadow-sm">Ester Boutique</h1>
                <p className="text-xl md:text-2xl font-lato text-gray-700 italic mb-10 max-w-2xl mx-auto">
                    "Where elegance meets timeless beauty. Curated collections for the modern woman."
                </p>
                <button
                    onClick={onShopClick}
                    className="px-12 py-4 bg-rose-gold text-white text-sm tracking-widest uppercase hover:bg-rose-gold/90 transition-all transform hover:scale-105 shadow-xl"
                >
                    Explore Collection
                </button>
            </div>
        </div>
    );
};

export default Hero;
