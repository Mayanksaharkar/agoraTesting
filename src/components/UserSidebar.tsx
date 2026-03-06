import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles, LogOut, Notebook, Shield, MessageCircle, Home, BookOpen, GraduationCap, Star,
  User, Wallet, ShoppingBag, ShoppingCart, Bell, Sun, Calendar, Clock, Package, Settings, Video, X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

interface UserSidebarProps {
  onClose?: () => void;
}

export default function UserSidebar({ onClose }: UserSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  const navSections: NavSection[] = [
    {
      title: 'Main',
      items: [
        { label: 'Home', icon: <Home className="w-5 h-5" />, path: '/user/home' },
        { label: 'Find Astrologers', icon: <Star className="w-5 h-5" />, path: '/user/astrologers' },
        { label: 'Live Sessions', icon: <Video className="w-5 h-5" />, path: '/user/dashboard' },
        { label: 'Chat', icon: <MessageCircle className="w-5 h-5" />, path: '/user/chat' },
      ],
    },
    {
      title: 'Astrology',
      items: [
        { label: 'Free Services', icon: <Sun className="w-5 h-5" />, path: '/user/horoscope' },
        { label: 'Kundali', icon: <Calendar className="w-5 h-5" />, path: '/user/kundali' },
        { label: 'AI Astrologer', icon: <Sparkles className="w-5 h-5" />, path: '/user/ai-astrologer', badge: 'New' },
        { label: 'Remedies', icon: <Sparkles className="w-5 h-5" />, path: '/user/remedies' },
      ],
    },
    {
      title: 'Learning',
      items: [
        { label: 'Courses', icon: <BookOpen className="w-5 h-5" />, path: '/user/courses' },
        { label: 'My Courses', icon: <GraduationCap className="w-5 h-5" />, path: '/user/my-courses' },
        { label: 'Blogs', icon: <Notebook className="w-5 h-5" />, path: '/user/blogs' },
      ],
    },
    {
      title: 'Shop',
      items: [
        { label: 'Astro Shop', icon: <ShoppingBag className="w-5 h-5" />, path: '/user/shop' },
        { label: 'Cart', icon: <ShoppingCart className="w-5 h-5" />, path: '/user/cart', badge: '3' },
        { label: 'My Orders', icon: <Package className="w-5 h-5" />, path: '/user/orders' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'My Profile', icon: <User className="w-5 h-5" />, path: '/user/profile' },
        { label: 'Wallet', icon: <Wallet className="w-5 h-5" />, path: '/user/wallet' },
        { label: 'My Bookings', icon: <Notebook className="w-5 h-5" />, path: '/user/bookings' },
        { label: 'Call History', icon: <Clock className="w-5 h-5" />, path: '/user/calls/history' },
        { label: 'Notifications', icon: <Bell className="w-5 h-5" />, path: '/user/notifications', badge: '3' },
        { label: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/user/settings' },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-emerald-100 flex flex-col sticky top-0">
      {/* Logo/Brand */}
      <div className="p-5 border-b border-emerald-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-emerald-900 text-sm">Ek Bhavishya</h2>
            <p className="text-[11px] text-emerald-600">Welcome, {user?.name || 'Explorer'}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-md hover:bg-emerald-50 lg:hidden">
          <X className="w-4 h-4 text-emerald-700" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin">
        {navSections.map((section, idx) => (
          <div key={section.title}>
            {idx > 0 && <Separator className="mb-3 bg-emerald-100" />}
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500 px-3 mb-1">{section.title}</p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); onClose?.(); }}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left text-sm',
                    isActive(item.path)
                      ? 'bg-emerald-600 text-white font-medium shadow-sm'
                      : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900'
                  )}
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge
                      className={cn(
                        'h-5 min-w-[20px] px-1.5 text-[10px]',
                        isActive(item.path)
                          ? 'bg-white/20 text-white border-0'
                          : 'bg-emerald-100 text-emerald-700 border-0'
                      )}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-emerald-100">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-emerald-600 hover:text-red-600 hover:bg-red-50"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );
}
