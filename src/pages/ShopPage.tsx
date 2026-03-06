import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, ShoppingCart, Heart, SlidersHorizontal } from 'lucide-react';

const categories = ['All', 'Gemstones', 'Rudraksha', 'Yantra', 'Bracelet', 'Pendant', 'Pooja Kit', 'Books'];

const products = [
  { id: 'p1', name: 'Natural Blue Sapphire (Neelam)', category: 'Gemstones', price: 8500, originalPrice: 12000, rating: 4.8, reviews: 124, image: '💎', seller: 'Gem Palace', inStock: true, tag: 'Best Seller' },
  { id: 'p2', name: '5 Mukhi Rudraksha Mala', category: 'Rudraksha', price: 1200, originalPrice: 1800, rating: 4.7, reviews: 89, image: '📿', seller: 'Sacred Store', inStock: true, tag: 'Popular' },
  { id: 'p3', name: 'Shree Yantra Gold Plated', category: 'Yantra', price: 2500, originalPrice: 3500, rating: 4.9, reviews: 67, image: '🔱', seller: 'Divine Shop', inStock: true, tag: '' },
  { id: 'p4', name: 'Tiger Eye Crystal Bracelet', category: 'Bracelet', price: 650, originalPrice: 999, rating: 4.5, reviews: 203, image: '🧿', seller: 'Crystal World', inStock: true, tag: 'Trending' },
  { id: 'p5', name: 'Natural Ruby (Manik) 3 Carat', category: 'Gemstones', price: 15000, originalPrice: 20000, rating: 4.6, reviews: 45, image: '❤️', seller: 'Gem Palace', inStock: true, tag: '' },
  { id: 'p6', name: 'Navgraha Pendant Silver', category: 'Pendant', price: 3200, originalPrice: 4500, rating: 4.8, reviews: 78, image: '🌟', seller: 'Sacred Store', inStock: false, tag: '' },
  { id: 'p7', name: 'Ganesh Puja Complete Kit', category: 'Pooja Kit', price: 899, originalPrice: 1299, rating: 4.4, reviews: 156, image: '🪔', seller: 'Pooja Bhandar', inStock: true, tag: 'New' },
  { id: 'p8', name: 'Light on Life - Astrology Book', category: 'Books', price: 450, originalPrice: 599, rating: 4.9, reviews: 312, image: '📖', seller: 'Astro Books', inStock: true, tag: '' },
  { id: 'p9', name: 'Yellow Sapphire (Pukhraj) 2ct', category: 'Gemstones', price: 5500, originalPrice: 7500, rating: 4.7, reviews: 91, image: '💛', seller: 'Gem Palace', inStock: true, tag: '' },
  { id: 'p10', name: 'Gauri Shankar Rudraksha', category: 'Rudraksha', price: 4500, originalPrice: 6000, rating: 4.6, reviews: 34, image: '🔴', seller: 'Sacred Store', inStock: true, tag: 'Premium' },
  { id: 'p11', name: 'Vastu Correction Kit', category: 'Pooja Kit', price: 1599, originalPrice: 2499, rating: 4.3, reviews: 67, image: '🏠', seller: 'Pooja Bhandar', inStock: true, tag: '' },
  { id: 'p12', name: 'Rose Quartz Healing Bracelet', category: 'Bracelet', price: 750, originalPrice: 1100, rating: 4.5, reviews: 189, image: '🩷', seller: 'Crystal World', inStock: true, tag: '' },
];

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

export default function ShopPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filtered = products
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]);
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold font-display text-emerald-950">Astro Shop</h1>
          <p className="text-emerald-500 text-sm">Authentic gemstones, rudraksha, yantras & more</p>
        </div>
        <button onClick={() => navigate('/user/cart')}
          className="relative flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-sm font-medium transition-colors">
          <ShoppingCart className="w-4 h-4" /> Cart
          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">3</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-emerald-400" />
          <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-emerald-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder:text-emerald-300" />
        </div>
        <div className="relative">
          <SlidersHorizontal className="absolute left-3 top-2.5 w-4 h-4 text-emerald-400 pointer-events-none" />
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="appearance-none pl-10 pr-8 py-2 rounded-lg border border-emerald-200 bg-white text-sm text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer">
            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              category === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}>{cat}</button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {filtered.map(product => (
          <div key={product.id}
            className="rounded-xl border border-emerald-100 bg-white cursor-pointer hover:shadow-md hover:border-emerald-200 transition-all group overflow-hidden"
            onClick={() => navigate(`/user/shop/${product.id}`)}>
            <div className="relative bg-emerald-50/60 p-5 flex items-center justify-center aspect-square">
              <span className="text-4xl md:text-5xl">{product.image}</span>
              <button className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors shadow-sm"
                onClick={e => toggleWishlist(product.id, e)}>
                <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-emerald-400'}`} />
              </button>
              {product.tag && (
                <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                  {product.tag}
                </span>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                  <span className="bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full">Out of Stock</span>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="text-[11px] text-emerald-500">{product.seller}</p>
              <p className="font-medium text-sm mt-0.5 line-clamp-2 text-emerald-900 group-hover:text-emerald-700 transition-colors">{product.name}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium text-emerald-800">{product.rating}</span>
                <span className="text-[11px] text-emerald-400">({product.reviews})</span>
              </div>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-base font-bold text-emerald-900">₹{product.price.toLocaleString()}</span>
                <span className="text-xs text-emerald-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="text-[10px] font-medium text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-emerald-500 text-sm">No products found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}
