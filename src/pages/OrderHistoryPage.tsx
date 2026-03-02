import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, Eye, MapPin, Star, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const orders = [
  {
    id: 'ORD-2025-001', date: '2025-01-15', status: 'shipped', total: 8500, items: [
      { name: 'Natural Blue Sapphire (Neelam)', price: 8500, qty: 1, image: '💎' },
    ], tracking: 'TRK987654321', expectedDelivery: 'Jan 20, 2025',
  },
  {
    id: 'ORD-2025-0008', date: '2025-01-10', status: 'delivered', total: 1850, items: [
      { name: '5 Mukhi Rudraksha Mala', price: 1200, qty: 1, image: '📿' },
      { name: 'Tiger Eye Crystal Bracelet', price: 650, qty: 1, image: '🧿' },
    ], tracking: 'TRK123456789', expectedDelivery: 'Jan 14, 2025',
  },
  {
    id: 'ORD-2024-0045', date: '2024-12-28', status: 'delivered', total: 2500, items: [
      { name: 'Shree Yantra Gold Plated', price: 2500, qty: 1, image: '🔱' },
    ], tracking: 'TRK456789012', expectedDelivery: 'Jan 2, 2025',
  },
  {
    id: 'ORD-2024-0039', date: '2024-12-15', status: 'cancelled', total: 15000, items: [
      { name: 'Natural Ruby (Manik) 3 Carat', price: 15000, qty: 1, image: '❤️' },
    ], tracking: '', expectedDelivery: '',
  },
  {
    id: 'ORD-2024-0032', date: '2024-12-01', status: 'delivered', total: 1348, items: [
      { name: 'Ganesh Puja Complete Kit', price: 899, qty: 1, image: '🪔' },
      { name: 'Light on Life - Astrology Book', price: 450, qty: 1, image: '📖' },
    ], tracking: 'TRK789012345', expectedDelivery: 'Dec 6, 2024',
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/30', icon: Clock },
  processing: { label: 'Processing', color: 'bg-blue-500/10 text-blue-600 border-blue-500/30', icon: Package },
  shipped: { label: 'Shipped', color: 'bg-purple-500/10 text-purple-600 border-purple-500/30', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-500/10 text-green-600 border-green-500/30', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-500/10 text-red-600 border-red-500/30', icon: Clock },
};

export default function OrderHistoryPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('all');

  const filtered = orders.filter(o => {
    if (tab === 'all') return true;
    return o.status === tab;
  });

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Order History</h1>
          <p className="text-muted-foreground text-sm">{orders.length} total orders</p>
        </div>
        <Button onClick={() => navigate('/user/shop')} variant="outline">
          <ShoppingBag className="w-4 h-4 mr-2" /> Continue Shopping
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All ({orders.length})</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {filtered.map(order => {
          const config = statusConfig[order.status];
          const StatusIcon = config.icon;
          return (
            <Card key={order.id} className="hover:border-primary/20 transition-colors">
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm">{order.id}</span>
                    <Badge className={config.color}>
                      <StatusIcon className="w-3 h-3 mr-1" /> {config.label}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Ordered: {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2 mb-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted/30 flex items-center justify-center text-lg">{item.image}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.qty}</p>
                      </div>
                      <span className="font-medium text-sm">₹{item.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <span className="text-sm text-muted-foreground">Total: </span>
                    <span className="font-bold">₹{order.total.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2">
                    {order.tracking && order.status === 'shipped' && (
                      <Button variant="outline" size="sm">
                        <MapPin className="w-3.5 h-3.5 mr-1" /> Track
                      </Button>
                    )}
                    {order.status === 'delivered' && (
                      <Button variant="outline" size="sm">
                        <Star className="w-3.5 h-3.5 mr-1" /> Review
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Eye className="w-3.5 h-3.5 mr-1" /> Details
                    </Button>
                  </div>
                </div>

                {/* Shipping progress for shipped orders */}
                {order.status === 'shipped' && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-muted-foreground">Ordered</span>
                      </div>
                      <div className="flex-1 h-0.5 bg-green-500 rounded" />
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-muted-foreground">Shipped</span>
                      </div>
                      <div className="flex-1 h-0.5 bg-muted rounded" />
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted" />
                        <span className="text-muted-foreground">Delivered</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Expected delivery: {order.expectedDelivery} • Tracking: {order.tracking}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium">No orders found</p>
          <p className="text-sm text-muted-foreground mt-1">No orders in this category.</p>
        </div>
      )}
    </div>
  );
}
