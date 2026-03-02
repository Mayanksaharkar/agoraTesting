import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Search, Plus, Eye, Edit, Trash2, MoreHorizontal, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const products = [
  { id: 'P001', name: 'Rudraksha Mala (5 Mukhi)', category: 'Rudraksha', price: 2499, mrp: 3499, stock: 3, status: 'active', image: '📿', sold: 156, rating: 4.8 },
  { id: 'P002', name: 'Navgraha Yantra Set', category: 'Yantras', price: 4999, mrp: 6999, stock: 12, status: 'active', image: '🔱', sold: 89, rating: 4.6 },
  { id: 'P003', name: 'Puja Thali Premium', category: 'Puja Items', price: 1299, mrp: 1799, stock: 25, status: 'active', image: '🍽️', sold: 234, rating: 4.4 },
  { id: 'P004', name: 'Gemstone Ring - Blue Sapphire', category: 'Gemstones', price: 8999, mrp: 12999, stock: 8, status: 'active', image: '💎', sold: 45, rating: 4.9 },
  { id: 'P005', name: 'Incense Sticks Combo (12 fragrances)', category: 'Incense', price: 599, mrp: 899, stock: 0, status: 'out_of_stock', image: '🪔', sold: 512, rating: 4.3 },
  { id: 'P006', name: 'Camphor Pack (100g)', category: 'Puja Items', price: 149, mrp: 199, stock: 5, status: 'active', image: '🕯️', sold: 890, rating: 4.1 },
  { id: 'P007', name: 'Sandalwood Powder (50g)', category: 'Puja Items', price: 349, mrp: 499, stock: 2, status: 'active', image: '🪵', sold: 321, rating: 4.5 },
  { id: 'P008', name: 'Brass Diya Set (Pack of 6)', category: 'Puja Items', price: 799, mrp: 1099, stock: 18, status: 'active', image: '🪔', sold: 167, rating: 4.7 },
  { id: 'P009', name: 'Crystal Shivling', category: 'Spiritual', price: 3499, mrp: 4999, stock: 0, status: 'inactive', image: '🔮', sold: 28, rating: 4.2 },
  { id: 'P010', name: 'Tulsi Mala', category: 'Spiritual', price: 399, mrp: 599, stock: 45, status: 'active', image: '📿', sold: 678, rating: 4.0 },
];

const statusColors: Record<string, string> = {
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  out_of_stock: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function SellerProductsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all');

  const filtered = products
    .filter((p) => tab === 'all' || p.status === tab)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Products</h1>
            <p className="text-xs text-muted-foreground">{products.length} products in your store</p>
          </div>
          <Button onClick={() => navigate('/seller/products/new')} className="gold-gradient text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />Add Product
          </Button>
        </div>
      </header>

      <main className="px-6 py-6 space-y-4">
        {/* Search & Filter */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All ({products.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({products.filter((p) => p.status === 'active').length})</TabsTrigger>
            <TabsTrigger value="out_of_stock">Out of Stock ({products.filter((p) => p.status === 'out_of_stock').length})</TabsTrigger>
            <TabsTrigger value="inactive">Inactive ({products.filter((p) => p.status === 'inactive').length})</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <Card key={product.id} className="hover:card-glow transition-all group">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center text-2xl shrink-0">
                    {product.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground">{product.category} • {product.id}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold">₹{product.price.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground line-through">₹{product.mrp.toLocaleString()}</span>
                      <Badge variant="outline" className={statusColors[product.status]}>{product.status.replace('_', ' ')}</Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => navigate(`/seller/products/${product.id}`)}>
                        <Eye className="w-4 h-4 mr-2" />View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate(`/seller/products/${product.id}/edit`)}>
                        <Edit className="w-4 h-4 mr-2" />Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <span>Stock: <strong className={product.stock < 5 ? 'text-destructive' : 'text-foreground'}>{product.stock}</strong></span>
                  <span>Sold: <strong className="text-foreground">{product.sold}</strong></span>
                  <span>Rating: <strong className="text-foreground">⭐ {product.rating}</strong></span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No products found</p>
          </div>
        )}
      </main>
    </div>
  );
}
