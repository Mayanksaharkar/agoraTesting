import { useState } from 'react';
import { Package, Search, Eye, Truck, IndianRupee, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

type OrderStatus = 'Placed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Refunded';

interface DummyOrder {
  id: string;
  customer: string;
  seller: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  placedAt: string;
  address: string;
}

const dummyOrders: DummyOrder[] = [
  { id: 'ORD-4567', customer: 'Amit Verma', seller: 'Divine Gems Store', items: [{ name: 'Blue Sapphire Ring', qty: 1, price: 15000 }], total: 15000, status: 'Placed', paymentMethod: 'UPI', placedAt: '2026-02-28 14:30', address: 'Sector 15, Noida, UP' },
  { id: 'ORD-4566', customer: 'Priya Sharma', seller: 'Sacred Rudraksha', items: [{ name: '5 Mukhi Rudraksha', qty: 2, price: 1500 }, { name: '7 Mukhi Rudraksha', qty: 1, price: 2500 }], total: 5500, status: 'Processing', paymentMethod: 'Card', placedAt: '2026-02-28 12:15', address: 'Banjara Hills, Hyderabad' },
  { id: 'ORD-4565', customer: 'Rahul Gupta', seller: 'Yantra World', items: [{ name: 'Shree Yantra', qty: 1, price: 4500 }], total: 4500, status: 'Shipped', paymentMethod: 'Wallet', placedAt: '2026-02-27 18:00', address: 'MG Road, Bangalore' },
  { id: 'ORD-4564', customer: 'Sneha Patel', seller: 'Puja Essentials', items: [{ name: 'Puja Thali Set', qty: 1, price: 1200 }, { name: 'Ganapathi Murti', qty: 1, price: 3500 }], total: 4700, status: 'Delivered', paymentMethod: 'UPI', placedAt: '2026-02-25 10:30', address: 'Satellite Road, Ahmedabad' },
  { id: 'ORD-4563', customer: 'Vikram Singh', seller: 'Vedic Incense Co.', items: [{ name: 'Sandalwood Incense x3', qty: 3, price: 450 }], total: 1350, status: 'Delivered', paymentMethod: 'COD', placedAt: '2026-02-24 09:45', address: 'Civil Lines, Jaipur' },
  { id: 'ORD-4562', customer: 'Ananya Roy', seller: 'Divine Gems Store', items: [{ name: 'Navratna Pendant', qty: 1, price: 8500 }], total: 8500, status: 'Cancelled', paymentMethod: 'Card', placedAt: '2026-02-23 16:20', address: 'Salt Lake, Kolkata' },
  { id: 'ORD-4561', customer: 'Karan Joshi', seller: 'Sacred Rudraksha', items: [{ name: '1 Mukhi Rudraksha', qty: 1, price: 25000 }], total: 25000, status: 'Processing', paymentMethod: 'UPI', placedAt: '2026-02-22 11:00', address: 'Andheri West, Mumbai' },
  { id: 'ORD-4560', customer: 'Meera Reddy', seller: 'Puja Essentials', items: [{ name: 'Brass Diya Set', qty: 2, price: 800 }], total: 1600, status: 'Refunded', paymentMethod: 'Wallet', placedAt: '2026-02-20 08:15', address: 'Jubilee Hills, Hyderabad' },
];

const statusColors: Record<OrderStatus, string> = {
  Placed: 'bg-blue-500/10 text-blue-600',
  Processing: 'bg-amber-500/10 text-amber-600',
  Shipped: 'bg-purple-500/10 text-purple-600',
  Delivered: 'bg-green-500/10 text-green-600',
  Cancelled: 'bg-red-500/10 text-red-600',
  Refunded: 'bg-gray-500/10 text-gray-600',
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<DummyOrder | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredList = dummyOrders.filter((o) => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && o.status.toLowerCase() === activeTab;
  });

  const totalRevenue = dummyOrders.filter((o) => o.status === 'Delivered').reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Order Management</h1>
          <p className="text-muted-foreground">Track and manage all platform orders</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: dummyOrders.length.toString(), icon: <Package className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Processing', value: dummyOrders.filter((o) => o.status === 'Processing' || o.status === 'Placed').length.toString(), icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Delivered', value: dummyOrders.filter((o) => o.status === 'Delivered').length.toString(), icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: <IndianRupee className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search by order ID or customer..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="placed">Placed</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Order ID</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Customer</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Seller</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Items</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Total</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Date</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((order) => (
                      <tr key={order.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3 text-sm font-mono font-medium">{order.id}</td>
                        <td className="p-3 text-sm">{order.customer}</td>
                        <td className="p-3 text-sm text-muted-foreground">{order.seller}</td>
                        <td className="p-3 text-sm">{order.items.length} item{order.items.length > 1 ? 's' : ''}</td>
                        <td className="p-3 text-sm font-medium">₹{order.total.toLocaleString()}</td>
                        <td className="p-3"><Badge className={`${statusColors[order.status]} border-0`}>{order.status}</Badge></td>
                        <td className="p-3 text-xs text-muted-foreground">{order.placedAt}</td>
                        <td className="p-3 text-right">
                          <Button variant="ghost" size="sm" onClick={() => { setSelectedOrder(order); setShowDetailDialog(true); }}>
                            <Eye className="w-4 h-4" />
                          </Button>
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

      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>{selectedOrder?.id}</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{selectedOrder.customer}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.address}</p>
                </div>
                <Badge className={`${statusColors[selectedOrder.status]} border-0`}>{selectedOrder.status}</Badge>
              </div>
              <div className="border rounded-lg divide-y">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3">
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.qty}</p>
                    </div>
                    <p className="text-sm font-medium">₹{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 bg-muted/50">
                  <p className="font-semibold">Total</p>
                  <p className="font-semibold">₹{selectedOrder.total.toLocaleString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Payment</p>
                  <p className="text-sm font-medium">{selectedOrder.paymentMethod}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Seller</p>
                  <p className="text-sm font-medium">{selectedOrder.seller}</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
                {selectedOrder.status === 'Placed' && <Button variant="destructive">Cancel Order</Button>}
                {(selectedOrder.status === 'Cancelled' || selectedOrder.status === 'Delivered') && <Button variant="outline">Process Refund</Button>}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
