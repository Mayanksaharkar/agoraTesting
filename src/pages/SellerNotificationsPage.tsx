import { useState } from 'react';
import { Bell, ShoppingCart, Package, Truck, AlertTriangle, CheckCircle2, Star, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const notifications = [
  { id: 1, type: 'order', title: 'New Order Received', message: 'Order ORD-1001 — Rudraksha Mala from Rahul Sharma', time: '5 min ago', read: false, icon: <ShoppingCart className="w-4 h-4" /> },
  { id: 2, type: 'order', title: 'New Order Received', message: 'Order ORD-1004 — Gemstone Ring from Sneha Gupta', time: '1 hour ago', read: false, icon: <ShoppingCart className="w-4 h-4" /> },
  { id: 3, type: 'shipping', title: 'Shipment Delivered', message: 'Order ORD-1005 delivered to Vikram Joshi in Jaipur', time: '3 hours ago', read: false, icon: <Truck className="w-4 h-4" /> },
  { id: 4, type: 'stock', title: 'Low Stock Alert', message: 'Sandalwood Powder has only 2 units left. Consider restocking.', time: '5 hours ago', read: false, icon: <AlertTriangle className="w-4 h-4" /> },
  { id: 5, type: 'review', title: 'New Product Review', message: 'Amit Patel rated Puja Thali Premium ⭐⭐⭐⭐ (4/5)', time: '8 hours ago', read: true, icon: <Star className="w-4 h-4" /> },
  { id: 6, type: 'payment', title: 'Payment Received', message: '₹4,999 credited for Order ORD-1002 (Navgraha Yantra Set)', time: '1 day ago', read: true, icon: <CheckCircle2 className="w-4 h-4" /> },
  { id: 7, type: 'stock', title: 'Low Stock Alert', message: 'Rudraksha Mala (5 Mukhi) has only 3 units left.', time: '1 day ago', read: true, icon: <AlertTriangle className="w-4 h-4" /> },
  { id: 8, type: 'system', title: 'KYC Document Verified', message: 'Your PAN card has been verified by the admin team.', time: '2 days ago', read: true, icon: <Info className="w-4 h-4" /> },
  { id: 9, type: 'shipping', title: 'Shipment In Transit', message: 'Order ORD-1003 picked up by BlueDart. Tracking: BD9876543210', time: '2 days ago', read: true, icon: <Truck className="w-4 h-4" /> },
  { id: 10, type: 'system', title: 'Policy Update', message: 'Return policy updated — please review the new terms.', time: '3 days ago', read: true, icon: <Info className="w-4 h-4" /> },
];

const typeColors: Record<string, string> = {
  order: 'text-blue-400 bg-blue-500/20',
  shipping: 'text-purple-400 bg-purple-500/20',
  stock: 'text-yellow-400 bg-yellow-500/20',
  review: 'text-amber-400 bg-amber-500/20',
  payment: 'text-green-400 bg-green-500/20',
  system: 'text-gray-400 bg-gray-500/20',
};

export default function SellerNotificationsPage() {
  const [notifs, setNotifs] = useState(notifications);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifs.filter((n) => !n.read).length;
  const filtered = filter === 'all' ? notifs : notifs.filter((n) => n.type === filter);

  const markAllRead = () => setNotifs(notifs.map((n) => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifs(notifs.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const types = ['all', 'order', 'shipping', 'stock', 'review', 'payment', 'system'];

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
              <Bell className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-foreground">Notifications</h1>
              <p className="text-xs text-muted-foreground">{unreadCount} unread notifications</p>
            </div>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllRead}>Mark All Read</Button>}
            <Button variant="ghost" size="sm" onClick={() => setNotifs([])}>Clear All</Button>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-4">
        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {types.map((t) => (
            <Button key={t} variant={filter === t ? 'default' : 'outline'} size="sm" onClick={() => setFilter(t)} className={filter === t ? 'gold-gradient text-primary-foreground' : ''}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Button>
          ))}
        </div>

        {/* Notification List */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No notifications</p>
            </div>
          ) : (
            filtered.map((notif) => (
              <Card key={notif.id} className={`cursor-pointer transition-all ${!notif.read ? 'border-primary/30 bg-primary/5' : ''}`} onClick={() => markRead(notif.id)}>
                <CardContent className="p-4 flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${typeColors[notif.type]}`}>{notif.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-medium ${!notif.read ? 'text-foreground' : 'text-muted-foreground'}`}>{notif.title}</p>
                      {!notif.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{notif.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{notif.time}</p>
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
