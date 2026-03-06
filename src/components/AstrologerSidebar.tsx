import { useNavigate, useLocation } from 'react-router-dom';
import {
  BarChart3, LogOut, Phone, Package, Sparkles, Layers, Notebook, Shield, MessageCircle,
  Home, User, Wallet, Star, Video, Clock, Bell, Settings, IndianRupee, Calendar, BookOpen, FileText,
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

export default function AstrologerSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();

  const navSections: NavSection[] = [
    {
      title: 'Main',
      items: [
        { label: 'Dashboard', icon: <Home className="w-5 h-5" />, path: '/astrologer/dashboard' },
        { label: 'My Profile', icon: <User className="w-5 h-5" />, path: '/astrologer/profile' },
        { label: 'Availability', icon: <Clock className="w-5 h-5" />, path: '/astrologer/availability' },
      ],
    },
    {
      title: 'Consultations',
      items: [
        { label: 'Call History', icon: <Phone className="w-5 h-5" />, path: '/astrologer/calls/history' },
        { label: 'Chat', icon: <MessageCircle className="w-5 h-5" />, path: '/astrologer/chat' },
        { label: 'Live Sessions', icon: <Video className="w-5 h-5" />, path: '/astrologer/live-sessions' },
        { label: 'Packages', icon: <Package className="w-5 h-5" />, path: '/astrologer/packages' },
      ],
    },
    {
      title: 'Services',
      items: [
        { label: 'Remedies', icon: <Sparkles className="w-5 h-5" />, path: '/astrologer/remedies' },
        { label: 'Pricing', icon: <IndianRupee className="w-5 h-5" />, path: '/astrologer/pricing' },
        { label: 'Bookings', icon: <Calendar className="w-5 h-5" />, path: '/astrologer/bookings', badge: '2' },
      ],
    },
    {
      title: 'Content',
      items: [
        { label: 'Courses', icon: <Layers className="w-5 h-5" />, path: '/astrologer/courses' },
        { label: 'Blogs', icon: <Notebook className="w-5 h-5" />, path: '/astrologer/blogs' },
        { label: 'Books', icon: <BookOpen className="w-5 h-5" />, path: '/astrologer/books' },
      ],
    },
    {
      title: 'Earnings',
      items: [
        { label: 'Earnings', icon: <BarChart3 className="w-5 h-5" />, path: '/astrologer/earnings' },
        { label: 'Wallet', icon: <Wallet className="w-5 h-5" />, path: '/astrologer/wallet' },
        { label: 'Withdrawals', icon: <IndianRupee className="w-5 h-5" />, path: '/astrologer/withdrawals' },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Reviews', icon: <Star className="w-5 h-5" />, path: '/astrologer/reviews' },
        { label: 'Notifications', icon: <Bell className="w-5 h-5" />, path: '/astrologer/notifications', badge: '5' },
        { label: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/astrologer/settings' },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="w-64 h-screen bg-card border-r border-border flex flex-col sticky top-0">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-display font-bold text-foreground">Astrologer Portal</h2>
            <p className="text-xs text-muted-foreground">Welcome, {user?.name || 'Astrologer'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        {navSections.map((section, idx) => (
          <div key={section.title}>
            {idx > 0 && <Separator className="mb-3" />}
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-1">{section.title}</p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left text-sm',
                    isActive(item.path)
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )}
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant={isActive(item.path) ? 'secondary' : 'default'} className="h-5 min-w-[20px] px-1.5 text-[10px]">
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
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );
}
