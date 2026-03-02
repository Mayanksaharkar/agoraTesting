import { useState } from 'react';
import { FolderTree, Plus, Edit, Trash2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const categories = [
  { id: 'CAT-1', name: 'Rudraksha', description: 'Authentic rudraksha beads and malas from Nepal and Indonesia', products: 12, status: 'active', image: '📿' },
  { id: 'CAT-2', name: 'Yantras', description: 'Sacred geometric diagrams for worship and meditation', products: 8, status: 'active', image: '🔱' },
  { id: 'CAT-3', name: 'Gemstones', description: 'Natural certified gemstones for astrological remedies', products: 6, status: 'active', image: '💎' },
  { id: 'CAT-4', name: 'Puja Items', description: 'Daily and special puja essentials - thali, diya, camphor, incense', products: 15, status: 'active', image: '🍽️' },
  { id: 'CAT-5', name: 'Incense', description: 'Premium quality incense sticks and cones in various fragrances', products: 5, status: 'active', image: '🪔' },
  { id: 'CAT-6', name: 'Spiritual', description: 'Spiritual items including tulsi mala, crystals, and idols', products: 7, status: 'active', image: '🔮' },
  { id: 'CAT-7', name: 'Books', description: 'Religious and spiritual books, almanacs, and panchang', products: 3, status: 'inactive', image: '📚' },
  { id: 'CAT-8', name: 'Clothing', description: 'Traditional prayer and puja clothing', products: 0, status: 'inactive', image: '👕' },
];

export default function SellerCategoriesPage() {
  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Categories</h1>
            <p className="text-xs text-muted-foreground">{categories.length} categories in your store</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gold-gradient text-primary-foreground"><Plus className="w-4 h-4 mr-2" />Add Category</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add New Category</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Category Name</Label>
                  <Input placeholder="e.g. Vastu Items" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Describe this category..." rows={3} />
                </div>
                <Button className="w-full gold-gradient text-primary-foreground">Create Category</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card key={cat.id} className="hover:card-glow transition-all">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">{cat.image}</div>
                    <div>
                      <h3 className="font-semibold">{cat.name}</h3>
                      <Badge variant="outline" className={cat.status === 'active' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'}>
                        {cat.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Edit className="w-3.5 h-3.5" /></Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3 line-clamp-2">{cat.description}</p>
                <div className="flex items-center gap-1 mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <Package className="w-3 h-3" />
                  <span>{cat.products} products</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
