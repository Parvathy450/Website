import React from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useStore();

    return (
        <div className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-rose-gold/20 flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                <button
                    onClick={addToCart.bind(null, product)}
                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full text-rose-gold shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose-gold hover:text-white"
                >
                    <Plus size={20} />
                </button>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <span className="text-[10px] tracking-[0.2em] uppercase text-rose-gold mb-1">{product.category}</span>
                <h3 className="text-lg font-playfair text-gray-900 group-hover:text-rose-gold transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2 italic">{product.description}</p>
                <div className="mt-auto pt-4 flex justify-between items-baseline">
                    <span className="text-xl font-lato font-light text-gray-900">${product.price}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
