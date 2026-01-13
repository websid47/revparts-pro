
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-slate-900 rounded-[2rem] border border-slate-800 hover:border-orange-600/50 transition-all duration-500 overflow-hidden group">
      <div className="relative h-64 overflow-hidden bg-slate-950">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 group-hover:rotate-1 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute top-4 right-4 bg-orange-600 text-white text-[10px] font-brand font-bold px-3 py-1 rounded-full uppercase tracking-tighter orange-glow">
          {product.category}
        </div>
        
        {/* Hover Specs Overlay */}
        <div className="absolute inset-0 bg-slate-950/90 flex flex-col justify-center items-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
           <h4 className="text-orange-500 font-brand font-bold uppercase text-xs tracking-widest mb-4">Specifications</h4>
           <div className="w-full space-y-2">
             {Object.entries(product.specs).map(([key, val]) => (
               <div key={key} className="flex justify-between text-[10px] border-b border-slate-800 pb-1">
                 <span className="uppercase text-slate-500 font-bold">{key}</span>
                 <span className="text-white font-medium italic">{val}</span>
               </div>
             ))}
           </div>
           <button 
            onClick={() => onAddToCart(product)}
            className="mt-6 w-full bg-white text-slate-950 py-3 rounded-xl font-brand font-black uppercase text-xs hover:bg-orange-600 hover:text-white transition-colors"
           >
             Quick Add +
           </button>
        </div>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-brand font-bold text-white uppercase tracking-tight truncate flex-1">{product.name}</h3>
        </div>
        <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6 h-8 overflow-hidden line-clamp-2 italic">
          "{product.description}"
        </p>
        <div className="flex items-center justify-between border-t border-slate-800/50 pt-6">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter">Unit Price</span>
            <span className="text-2xl font-brand font-black text-orange-600">${product.price.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-slate-800 hover:bg-orange-600 text-white w-12 h-12 rounded-2xl transition-all duration-300 group-hover:orange-glow flex items-center justify-center transform active:scale-95"
            title="Add to Garage"
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
