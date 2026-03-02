import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, X, Plus, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

const categories = ['Rudraksha', 'Yantras', 'Gemstones', 'Puja Items', 'Incense', 'Spiritual', 'Books', 'Clothing'];

export default function SellerAddProductPage() {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>(['📿']);
  const [tags, setTags] = useState(['puja', 'spiritual']);
  const [tagInput, setTagInput] = useState('');
  const [form, setForm] = useState({
    name: '', category: '', description: '', price: '', mrp: '', stock: '', sku: '', weight: '', dimensions: '',
    refundable: true, returnable: true, freeShipping: false,
  });

  const set = (key: string, val: string | boolean) => setForm({ ...form, [key]: val });
  const addTag = () => { if (tagInput.trim()) { setTags([...tags, tagInput.trim()]); setTagInput(''); } };
  const removeTag = (t: string) => setTags(tags.filter((x) => x !== t));

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/seller/products')}><ArrowLeft className="w-4 h-4" /></Button>
            <div>
              <h1 className="font-display font-bold text-foreground">Add New Product</h1>
              <p className="text-xs text-muted-foreground">Fill in the product details below</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Save as Draft</Button>
            <Button className="gold-gradient text-primary-foreground">Publish Product</Button>
          </div>
        </div>
      </header>

      <main className="px-6 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Basic Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Product Name *</Label>
                  <Input placeholder="Enter product name" value={form.name} onChange={(e) => set('name', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select value={form.category} onValueChange={(v) => set('category', v)}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input placeholder="e.g. RDK-5M-001" value={form.sku} onChange={(e) => set('sku', e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Textarea placeholder="Write a detailed product description..." rows={6} value={form.description} onChange={(e) => set('description', e.target.value)} />
                </div>
              </CardContent>
            </Card>

            {/* Images */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Product Images</CardTitle></CardHeader>
              <CardContent>
                <div className="flex gap-3 flex-wrap">
                  {images.map((img, i) => (
                    <div key={i} className="relative w-24 h-24 rounded-xl bg-secondary flex items-center justify-center text-3xl border-2 border-dashed border-border">
                      {img}
                      <button className="absolute -top-2 -right-2 w-5 h-5 bg-destructive rounded-full flex items-center justify-center" onClick={() => setImages(images.filter((_, j) => j !== i))}>
                        <X className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  ))}
                  <button className="w-24 h-24 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 text-muted-foreground hover:border-primary hover:text-primary transition">
                    <Upload className="w-5 h-5" />
                    <span className="text-[10px]">Add Image</span>
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Upload up to 6 images. First image is the cover.</p>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Pricing & Stock</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Selling Price (₹) *</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="number" placeholder="0" className="pl-10" value={form.price} onChange={(e) => set('price', e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>MRP (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input type="number" placeholder="0" className="pl-10" value={form.mrp} onChange={(e) => set('mrp', e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Stock Quantity *</Label>
                    <Input type="number" placeholder="0" value={form.stock} onChange={(e) => set('stock', e.target.value)} />
                  </div>
                </div>
                {form.price && form.mrp && Number(form.mrp) > Number(form.price) && (
                  <p className="text-sm text-green-400">Discount: {Math.round((1 - Number(form.price) / Number(form.mrp)) * 100)}% off</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shipping */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Shipping</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Weight (grams)</Label>
                  <Input placeholder="e.g. 250" value={form.weight} onChange={(e) => set('weight', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Dimensions (L x W x H cm)</Label>
                  <Input placeholder="e.g. 10 x 5 x 3" value={form.dimensions} onChange={(e) => set('dimensions', e.target.value)} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Free Shipping</Label>
                  <Switch checked={form.freeShipping} onCheckedChange={(v) => set('freeShipping', v)} />
                </div>
              </CardContent>
            </Card>

            {/* Policies */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Policies</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Refundable</Label>
                  <Switch checked={form.refundable} onCheckedChange={(v) => set('refundable', v)} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Returnable</Label>
                  <Switch checked={form.returnable} onCheckedChange={(v) => set('returnable', v)} />
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader><CardTitle className="text-sm">Tags</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span key={t} className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs">
                      {t}
                      <button onClick={() => removeTag(t)} className="hover:text-destructive"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Add tag" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} className="text-sm" />
                  <Button variant="outline" size="sm" onClick={addTag}><Plus className="w-3 h-3" /></Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
