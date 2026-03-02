import { useState } from 'react';
import { Truck, Search, Package, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const shipments = [
  { id: 'SHP-2001', orderId: 'ORD-1002', product: 'Navgraha Yantra Set', courier: 'Delhivery', trackingId: 'DL1234567890', status: 'in_transit', expectedDate: '2026-03-02', customer: 'Priya Singh', destination: 'Ahmedabad' },
  { id: 'SHP-2002', orderId: 'ORD-1003', product: 'Puja Thali Premium', courier: 'BlueDart', trackingId: 'BD9876543210', status: 'out_for_delivery', expectedDate: '2026-02-28', customer: 'Amit Patel', destination: 'Pune' },
  { id: 'SHP-2003', orderId: 'ORD-1004', product: 'Gemstone Ring - Blue Sapphire', courier: 'DTDC', trackingId: 'DTDC5566778899', status: 'in_transit', expectedDate: '2026-03-01', customer: 'Sneha Gupta', destination: 'Delhi' },
  { id: 'SHP-2004', orderId: 'ORD-1005', product: 'Incense Sticks Combo', courier: 'India Post', trackingId: 'IP11223344', status: 'delivered', expectedDate: '2026-02-26', customer: 'Vikram Joshi', destination: 'Jaipur' },
  { id: 'SHP-2005', orderId: 'ORD-1006', product: 'Camphor Pack', courier: 'Ecom Express', trackingId: 'ECM7788990011', status: 'delivered', expectedDate: '2026-02-25', customer: 'Meera Reddy', destination: 'Hyderabad' },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  in_transit: { label: 'In Transit', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  delivered: { label: 'Delivered', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  returned: { label: 'Returned', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
};

export default function SellerShipmentsPage() {
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = shipments
    .filter((s) => tab === 'all' || s.status === tab)
    .filter((s) => s.trackingId.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
            <Truck className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-foreground">Shipments</h1>
            <p className="text-xs text-muted-foreground">Track all your shipments</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Shipments', value: shipments.length, icon: <Truck className="w-5 h-5" /> },
            { label: 'In Transit', value: shipments.filter((s) => s.status === 'in_transit').length, icon: <Package className="w-5 h-5" /> },
            { label: 'Out for Delivery', value: shipments.filter((s) => s.status === 'out_for_delivery').length, icon: <MapPin className="w-5 h-5" /> },
            { label: 'Delivered', value: shipments.filter((s) => s.status === 'delivered').length, icon: <CheckCircle2 className="w-5 h-5" /> },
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

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by tracking ID or customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="in_transit">In Transit</TabsTrigger>
            <TabsTrigger value="out_for_delivery">Out for Delivery</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Truck className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No shipments found</p>
            </div>
          ) : (
            filtered.map((shipment) => (
              <Card key={shipment.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <Truck className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">{shipment.id}</p>
                        <Badge variant="outline" className={statusConfig[shipment.status]?.color}>{statusConfig[shipment.status]?.label}</Badge>
                      </div>
                      <p className="text-sm">{shipment.product}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                        <span>{shipment.courier} • {shipment.trackingId}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{shipment.destination}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Expected: {shipment.expectedDate}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Track</Button>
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
