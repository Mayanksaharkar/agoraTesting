import { useState } from 'react';
import { Bell, Phone, ShoppingBag, Video, Wallet, Star, MessageCircle, Calendar, Sparkles, BookOpen, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: React.ReactNode;
}

const initialNotifications: Notification[] = [
  { id: 1, type: 'call', title: 'Missed Call', message: 'You missed a call from Ravi Kumar', time: '5 min ago', read: false, icon: <Phone className="w-4 h-4" /> },
  { id: 2, type: 'booking', title: 'New Remedy Booking', message: 'Priya Mehta booked VIP E-Pooja service', time: '15 min ago', read: false, icon: <Sparkles className="w-4 h-4" /> },
  { id: 3, type: 'review', title: 'New Review', message: 'Ankit Singh gave you 5 stars - "Excellent reading!"', time: '1 hour ago', read: false, icon: <Star className="w-4 h-4" /> },
  { id: 4, type: 'wallet', title: 'Payment Credited', message: '₹385 credited for audio call with Sanjay Patel', time: '2 hours ago', read: false, icon: <Wallet className="w-4 h-4" /> },
  { id: 5, type: 'course', title: 'New Enrollment', message: 'Neha Gupta enrolled in your "Vedic Basics" course', time: '3 hours ago', read: false, icon: <BookOpen className="w-4 h-4" /> },
  { id: 6, type: 'chat', title: 'New Chat Message', message: 'Meera Joshi sent you a message', time: '4 hours ago', read: true, icon: <MessageCircle className="w-4 h-4" /> },
  { id: 7, type: 'wallet', title: 'Withdrawal Processed', message: '₹10,000 transferred to HDFC ****4321', time: '1 day ago', read: true, icon: <Wallet className="w-4 h-4" /> },
  { id: 8, type: 'booking', title: 'Booking Completed', message: 'Remedy response delivered to Vikram Rao', time: '1 day ago', read: true, icon: <Sparkles className="w-4 h-4" /> },
  { id: 9, type: 'live', title: 'Live Session Reminder', message: 'Your scheduled live session starts in 30 minutes', time: '2 days ago', read: true, icon: <Video className="w-4 h-4" /> },
  { id: 10, type: 'review', title: 'Review Response', message: 'Platform highlighted your review from Pooja Sharma', time: '2 days ago', read: true, icon: <Star className="w-4 h-4" /> },
];

const filterTypes = ['all', 'call', 'booking', 'review', 'wallet', 'chat', 'live', 'course'];

export default function AstrologerNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered = filter === 'all' ? notifications : notifications.filter((n) => n.type === filter);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const clearAll = () => setNotifications([]);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="font-display font-bold text-foreground">Notifications</h1>
              <p className="text-xs text-muted-foreground">{unreadCount} unread notifications</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={markAllRead} disabled={unreadCount === 0}>Mark all read</Button>
            <Button size="sm" variant="ghost" onClick={clearAll} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-4">
        {/* Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          {filterTypes.map((f) => (
            <Button key={f} size="sm" variant={filter === f ? 'default' : 'outline'} onClick={() => setFilter(f)} className="capitalize text-xs">
              {f}
            </Button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No notifications</p>
            </div>
          ) : (
            filtered.map((n) => (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={cn(
                  'flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors',
                  n.read ? 'bg-card border-border' : 'bg-primary/5 border-primary/20'
                )}
              >
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center', n.read ? 'bg-secondary' : 'bg-primary/20')}>
                  {n.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className={cn('text-sm', !n.read && 'font-semibold')}>{n.title}</p>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
