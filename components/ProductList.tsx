import React, { useState, useMemo } from 'react';
import { Product, TranslationKey } from '../types';
import { FadeInImage } from './FadeInImage';
import { Search, Filter } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';

interface ProductListProps {
  t: (key: TranslationKey) => string;
}

export const ProductList: React.FC<ProductListProps> = ({ t }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const categories = ['all', 'skincare', 'makeup', 'fragrance'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-4xl text-stone-800 mb-4">{t('shop_title')}</h2>
        
        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
            <input
              type="text"
              placeholder={t('search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-transparent shadow-sm transition"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-stone-900 text-white' 
                    : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {cat === 'all' ? t('filter_all') : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="relative aspect-[4/5] mb-4 rounded-xl overflow-hidden">
              <FadeInImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg hover:bg-brand-500 hover:text-white transition-colors transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300">
                 <span className="font-semibold text-xs uppercase tracking-widest">{t('add_to_cart')}</span>
              </button>
            </div>
            <h3 className="font-serif text-xl text-stone-900">{product.name}</h3>
            <p className="text-sm text-stone-500 mt-1 mb-2">{product.description}</p>
            <p className="font-medium text-stone-800">${product.price}</p>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-stone-500">
          No products found.
        </div>
      )}
    </div>
  );
};