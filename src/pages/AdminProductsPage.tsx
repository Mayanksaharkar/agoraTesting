import { useState } from 'react';
import { ShoppingBag, Search, MoreHorizontal, Eye, Ban, CheckCircle, Image, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type ProductStatus = 'Active' | 'Pending' | 'Rejected' | 'Out of Stock';

interface DummyProduct {
  id: string;
  name: string;
  seller: string;
  category: string;
  price: number;
  mrp: number;
  stock: number;
  status: ProductStatus;
  rating: number;
  orders: number;
  createdAt: string;
}

const dummyProducts: DummyProduct[] = [
  { id: 'PRD001', name: '7 Mukhi Rudraksha', seller: 'Sacred Rudraksha', category: 'Rudraksha', price: 2500, mrp: 3500, stock: 45, status: 'Active', rating: 4.8, orders: 128, createdAt: '2025-08-15' },
  { id: 'PRD002', name: 'Blue Sapphire (Neelam)', seller: 'Divine Gems Store', category: 'Gemstones', price: 15000, mrp: 22000, stock: 12, status: 'Active', rating: 4.7, orders: 56, createdAt: '2025-09-10' },
  { id: 'PRD003', name: 'Shree Yantra (Gold Plated)', seller: 'Yantra World', category: 'Yantras', price: 4500, mrp: 6000, stock: 0, status: 'Out of Stock', rating: 4.9, orders: 89, createdAt: '2025-07-20' },
  { id: 'PRD004', name: 'Rose Quartz Crystal Ball', seller: 'Crystal Palace', category: 'Crystals', price: 1800, mrp: 2500, stock: 30, status: 'Pending', rating: 0, orders: 0, createdAt: '2026-02-20' },
  { id: 'PRD005', name: 'Puja Thali Set (Brass)', seller: 'Puja Essentials', category: 'Puja Items', price: 1200, mrp: 1800, stock: 65, status: 'Active', rating: 4.5, orders: 210, createdAt: '2025-06-05' },
  { id: 'PRD006', name: 'Tulsi Mala (108 Beads)', seller: 'Mantra Mala Store', category: 'Prayer Beads', price: 350, mrp: 500, stock: 120, status: 'Pending', rating: 0, orders: 0, createdAt: '2026-02-25' },
  { id: 'PRD007', name: 'Vedic Astrology Book Set', seller: 'Astro Books Hub', category: 'Books', price: 2200, mrp: 3000, stock: 0, status: 'Rejected', rating: 0, orders: 0, createdAt: '2026-01-18' },
  { id: 'PRD008', name: 'Navagraha Ring (Silver)', seller: 'Divine Gems Store', category: 'Gemstones', price: 8500, mrp: 12000, stock: 18, status: 'Active', rating: 4.6, orders: 74, createdAt: '2025-10-12' },
  { id: 'PRD009', name: 'Sandalwood Incense (100pk)', seller: 'Vedic Incense Co.', category: 'Incense', price: 450, mrp: 600, stock: 200, status: 'Active', rating: 4.4, orders: 342, createdAt: '2025-08-22' },
  { id: 'PRD010', name: 'Ganapathi Murti (Marble)', seller: 'Puja Essentials', category: 'Puja Items', price: 3500, mrp: 5000, stock: 8, status: 'Active', rating: 4.7, orders: 92, createdAt: '2025-09-30' },
];

const statusColors: Record<ProductStatus, string> = {
  Active: 'bg-green-500/10 text-green-600',
  Pending: 'bg-amber-500/10 text-amber-600',
  Rejected: 'bg-red-500/10 text-red-600',
  'Out of Stock': 'bg-gray-500/10 text-gray-600',
};

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredList = dummyProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    if (activeTab === 'out of stock') return matchSearch && p.status === 'Out of Stock';
    return matchSearch && p.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummyProducts.length,
    active: dummyProducts.filter((p) => p.status === 'Active').length,
    pending: dummyProducts.filter((p) => p.status === 'Pending').length,
    rejected: dummyProducts.filter((p) => p.status === 'Rejected').length,
    oos: dummyProducts.filter((p) => p.status === 'Out of Stock').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Product Management</h1>
          <p className="text-muted-foreground">Review and moderate seller products</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Products', count: counts.all, icon: <ShoppingBag className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Active', count: counts.active, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending Review', count: counts.pending, icon: <Eye className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Out of Stock', count: counts.oos, icon: <Ban className="w-5 h-5 text-gray-500" />, bg: 'bg-gray-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.count}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search products or sellers..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="active">Active ({counts.active})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
          <TabsTrigger value="out of stock">Out of Stock ({counts.oos})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Product</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Seller</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Category</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Price</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Stock</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Rating</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((product) => (
                      <tr key={product.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center"><Image className="w-5 h-5 text-muted-foreground" /></div>
                            <div>
                              <p className="text-sm font-medium">{product.name}</p>
                              <p className="text-xs text-muted-foreground">{product.id} · {product.orders} orders</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-sm">{product.seller}</td>
                        <td className="p-3"><Badge variant="outline" className="text-[10px]">{product.category}</Badge></td>
                        <td className="p-3">
                          <p className="text-sm font-medium">₹{product.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground line-through">₹{product.mrp.toLocaleString()}</p>
                        </td>
                        <td className="p-3 text-sm">{product.stock}</td>
                        <td className="p-3"><Badge className={`${statusColors[product.status]} border-0`}>{product.status}</Badge></td>
                        <td className="p-3 text-sm">{product.rating > 0 ? `⭐ ${product.rating}` : '—'}</td>
                        <td className="p-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {product.status === 'Pending' && (
                                <>
                                  <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                                </>
                              )}
                              {product.status === 'Active' && (
                                <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Delist</DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
