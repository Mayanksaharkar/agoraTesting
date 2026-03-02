import { useState } from 'react';
import { ShoppingCart, Search, Package, Truck, CheckCircle2, Clock, Eye, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const orders = [
  { id: 'ORD-1001', product: 'Rudraksha Mala (5 Mukhi)', customer: 'Rahul Sharma', phone: '+91 98765XXXXX', amount: 2499, qty: 1, status: 'pending', date: '2026-02-28', address: '45 MG Road, Mumbai 400001' },
  { id: 'ORD-1002', product: 'Navgraha Yantra Set', customer: 'Priya Singh', phone: '+91 87654XXXXX', amount: 4999, qty: 1, status: 'processing', date: '2026-02-28', address: '12 Sardar Patel Nagar, Ahmedabad' },
  { id: 'ORD-1003', product: 'Puja Thali Premium', customer: 'Amit Patel', phone: '+91 76543XXXXX', amount: 1299, qty: 2, status: 'shipped', date: '2026-02-27', address: '789 Nehru Street, Pune 411001' },
  { id: 'ORD-1004', product: 'Gemstone Ring - Blue Sapphire', customer: 'Sneha Gupta', phone: '+91 65432XXXXX', amount: 8999, qty: 1, status: 'shipped', date: '2026-02-27', address: 'Flat 5A, Laxmi Tower, Delhi' },
  { id: 'ORD-1005', product: 'Incense Sticks Combo', customer: 'Vikram Joshi', phone: '+91 54321XXXXX', amount: 599, qty: 3, status: 'delivered', date: '2026-02-26', address: '23 Gandhi Road, Jaipur' },
  { id: 'ORD-1006', product: 'Camphor Pack (100g)', customer: 'Meera Reddy', phone: '+91 43210XXXXX', amount: 298, qty: 2, status: 'delivered', date: '2026-02-25', address: '67 Tank Bund, Hyderabad' },
  { id: 'ORD-1007', product: 'Tulsi Mala', customer: 'Deepak Kumar', phone: '+91 32109XXXXX', amount: 399, qty: 1, status: 'cancelled', date: '2026-02-25', address: '90 Anna Salai, Chennai' },
  { id: 'ORD-1008', product: 'Brass Diya Set', customer: 'Kavita Shah', phone: '+91 21098XXXXX', amount: 799, qty: 1, status: 'returned', date: '2026-02-24', address: '34 Brigade Road, Bangalore' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
  returned: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock className="w-4 h-4" />,
  processing: <Package className="w-4 h-4" />,
  shipped: <Truck className="w-4 h-4" />,
  delivered: <CheckCircle2 className="w-4 h-4" />,
};

export default function SellerOrdersPage() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all');
  const [detailOrder, setDetailOrder] = useState<typeof orders[0] | null>(null);

  const filtered = orders
    .filter((o) => tab === 'all' || o.status === tab)
    .filter((o) => o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()));

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    revenue: orders.filter((o) => o.status !== 'cancelled' && o.status !== 'returned').reduce((a, o) => a + o.amount, 0),
  };

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Orders</h1>
            <p className="text-xs text-muted-foreground">Manage and track customer orders</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Orders', value: stats.total, icon: <ShoppingCart className="w-5 h-5" /> },
            { label: 'Pending', value: stats.pending, icon: <Clock className="w-5 h-5" /> },
            { label: 'Shipped', value: stats.shipped, icon: <Truck className="w-5 h-5" /> },
            { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: <CheckCircle2 className="w-5 h-5" /> },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground">{s.icon}</div>
                <div>
                  <p className="text-xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search & Tabs */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by order ID or customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="flex-wrap">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="shipped">Shipped</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Orders List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No orders found</p>
            </div>
          ) : (
            filtered.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">{order.id}</p>
                        <Badge variant="outline" className={statusColors[order.status]}>{order.status}</Badge>
                      </div>
                      <p className="text-sm">{order.product} × {order.qty}</p>
                      <p className="text-xs text-muted-foreground">{order.customer} • {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{order.amount.toLocaleString()}</p>
                      <div className="flex gap-1 mt-1">
                        {order.status === 'pending' && (
                          <Button size="sm" className="gold-gradient text-primary-foreground text-xs">Accept</Button>
                        )}
                        {order.status === 'processing' && (
                          <Button size="sm" variant="outline" className="text-xs">Ship</Button>
                        )}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="ghost" onClick={() => setDetailOrder(order)}><Eye className="w-3 h-3" /></Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader><DialogTitle>Order {order.id}</DialogTitle></DialogHeader>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Product</span>
                                <span className="text-sm font-medium">{order.product}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Customer</span>
                                <span className="text-sm">{order.customer}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Phone</span>
                                <span className="text-sm">{order.phone}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Qty</span>
                                <span className="text-sm">{order.qty}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Amount</span>
                                <span className="text-sm font-bold">₹{order.amount.toLocaleString()}</span>
                              </div>
                              <div>
                                <span className="text-sm text-muted-foreground">Delivery Address</span>
                                <p className="text-sm mt-1">{order.address}</p>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Status</span>
                                <Badge variant="outline" className={statusColors[order.status]}>{order.status}</Badge>
                              </div>
                              {(order.status === 'pending' || order.status === 'processing') && (
                                <div className="flex gap-2 pt-2">
                                  <Select>
                                    <SelectTrigger><SelectValue placeholder="Update Status" /></SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="processing">Processing</SelectItem>
                                      <SelectItem value="shipped">Shipped</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <Button className="gold-gradient text-primary-foreground">Update</Button>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
