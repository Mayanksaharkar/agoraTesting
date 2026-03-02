import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, ShoppingCart, Heart, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display">Astro Shop</h1>
          <p className="text-muted-foreground text-sm">Authentic gemstones, rudraksha, yantras & more</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/user/cart')} className="relative">
          <ShoppingCart className="w-4 h-4 mr-2" /> Cart
          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">3</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <Button key={cat} variant={category === cat ? 'default' : 'outline'} size="sm"
            onClick={() => setCategory(cat)} className="shrink-0">{cat}</Button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(product => (
          <Card key={product.id} className="cursor-pointer hover:border-primary/50 transition-all group overflow-hidden"
            onClick={() => navigate(`/user/shop/${product.id}`)}>
            <CardContent className="p-0">
              <div className="relative bg-muted/30 p-6 flex items-center justify-center">
                <span className="text-5xl">{product.image}</span>
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                  onClick={e => toggleWishlist(product.id, e)}>
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                </button>
                {product.tag && (
                  <Badge className="absolute top-3 left-3 text-[10px]">{product.tag}</Badge>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground">{product.seller}</p>
                <p className="font-medium text-sm mt-1 line-clamp-2 group-hover:text-primary transition-colors">{product.name}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                  <span className="text-xs font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <Badge variant="secondary" className="text-[10px] text-green-600">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}
