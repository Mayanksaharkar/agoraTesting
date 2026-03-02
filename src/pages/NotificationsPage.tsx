import { useState } from 'react';
import { Bell, Phone, Video, ShoppingBag, Calendar, Wallet, MessageCircle, Star, BookOpen, Check, CheckCheck, Trash2, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

type Notification = {
  id: string; type: string; title: string; message: string; time: string; read: boolean; icon: any; color: string;
};

const initialNotifications: Notification[] = [
  { id: 'n1', type: 'call', title: 'Missed Call', message: 'You missed a call from Pandit Sharma. Tap to call back.', time: '5 min ago', read: false, icon: Phone, color: 'text-green-500 bg-green-500/10' },
  { id: 'n2', type: 'order', title: 'Order Shipped!', message: 'Your order #ORD-2025-001 (Blue Sapphire) has been shipped. Track your delivery.', time: '1 hour ago', read: false, icon: ShoppingBag, color: 'text-blue-500 bg-blue-500/10' },
  { id: 'n3', type: 'live', title: 'Live Session Starting', message: '"Mercury Transit Effects 2025" by Pandit Sharma is starting in 15 minutes!', time: '2 hours ago', read: false, icon: Video, color: 'text-red-500 bg-red-500/10' },
  { id: 'n4', type: 'wallet', title: 'Wallet Credited', message: '₹50 refund has been credited to your wallet for missed call.', time: '3 hours ago', read: true, icon: Wallet, color: 'text-yellow-500 bg-yellow-500/10' },
  { id: 'n5', type: 'remedy', title: 'Remedy Response Ready', message: 'Your remedy booking with Acharya Mishra has a new response. Check it now!', time: '5 hours ago', read: true, icon: Calendar, color: 'text-purple-500 bg-purple-500/10' },
  { id: 'n6', type: 'chat', title: 'New Message', message: 'Jyotishi Devi sent you a message regarding your consultation.', time: '8 hours ago', read: true, icon: MessageCircle, color: 'text-indigo-500 bg-indigo-500/10' },
  { id: 'n7', type: 'review', title: 'Rate Your Experience', message: 'How was your call with Guru Patel? Leave a review to help others.', time: '1 day ago', read: true, icon: Star, color: 'text-orange-500 bg-orange-500/10' },
  { id: 'n8', type: 'course', title: 'Course Update', message: 'New lesson "Planetary Transits" added to "Vedic Astrology Basics".', time: '1 day ago', read: true, icon: BookOpen, color: 'text-teal-500 bg-teal-500/10' },
  { id: 'n9', type: 'order', title: 'Order Delivered', message: 'Your order #ORD-2025-0008 (Rudraksha Mala) has been delivered!', time: '2 days ago', read: true, icon: ShoppingBag, color: 'text-blue-500 bg-blue-500/10' },
  { id: 'n10', type: 'wallet', title: 'Low Balance Alert', message: 'Your wallet balance is below ₹100. Recharge to continue using services.', time: '3 days ago', read: true, icon: Wallet, color: 'text-yellow-500 bg-yellow-500/10' },
];

export default function NotificationsPage() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast({ title: 'All Read', description: 'All notifications marked as read' });
  };

  const clearAll = () => {
    setNotifications([]);
    toast({ title: 'Cleared', description: 'All notifications cleared' });
  };

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'all') return true;
    return n.type === filter;
  });

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Notifications</h1>
          <p className="text-muted-foreground text-sm">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="w-4 h-4 mr-1" /> Mark all read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAll}>
              <Trash2 className="w-4 h-4 mr-1" /> Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: `Unread (${unreadCount})` },
          { key: 'call', label: 'Calls' },
          { key: 'order', label: 'Orders' },
          { key: 'wallet', label: 'Wallet' },
          { key: 'live', label: 'Live' },
        ].map(f => (
          <Button key={f.key} variant={filter === f.key ? 'default' : 'outline'} size="sm"
            onClick={() => setFilter(f.key)} className="shrink-0 text-xs">{f.label}</Button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-2">
        {filtered.map(n => (
          <Card key={n.id} className={`cursor-pointer transition-all hover:border-primary/30 ${!n.read ? 'border-primary/20 bg-primary/[0.02]' : ''}`}
            onClick={() => markRead(n.id)}>
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className={`p-2 rounded-xl ${n.color.split(' ')[1]} shrink-0 h-fit`}>
                  <n.icon className={`w-4 h-4 ${n.color.split(' ')[0]}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm ${!n.read ? 'font-semibold' : 'font-medium'}`}>{n.title}</p>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium">No notifications</p>
          <p className="text-sm text-muted-foreground mt-1">
            {filter === 'all' ? 'You\'re all caught up!' : 'No notifications in this category.'}
          </p>
        </div>
      )}
    </div>
  );
}
