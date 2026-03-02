import { useNavigate, useLocation } from 'react-router-dom';
import {
  Shield, LogOut, LayoutDashboard, Users, Star, Store, BookOpen, GraduationCap,
  Bell, Phone, Calendar, ShoppingBag, Package, CreditCard, FileText, MessageSquare,
  Video, Settings, BarChart3, AlertTriangle, Newspaper, Gavel,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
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

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navSections: NavSection[] = [
    {
      title: 'Main',
      items: [
        { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/admin/dashboard' },
        { label: 'Analytics', icon: <BarChart3 className="w-5 h-5" />, path: '/admin/analytics' },
      ],
    },
    {
      title: 'User Management',
      items: [
        { label: 'Users', icon: <Users className="w-5 h-5" />, path: '/admin/users' },
        { label: 'Astrologers', icon: <Star className="w-5 h-5" />, path: '/admin/astrologers' },
        { label: 'Sellers', icon: <Store className="w-5 h-5" />, path: '/admin/sellers' },
        { label: 'Interviews', icon: <Calendar className="w-5 h-5" />, path: '/admin/interviews', badge: '3' },
      ],
    },
    {
      title: 'Content',
      items: [
        { label: 'Courses', icon: <GraduationCap className="w-5 h-5" />, path: '/admin/courses' },
        { label: 'Admin Courses', icon: <BookOpen className="w-5 h-5" />, path: '/admin/admin-courses' },
        { label: 'Blogs', icon: <Newspaper className="w-5 h-5" />, path: '/admin/blogs', badge: '5' },
        { label: 'Notices', icon: <Bell className="w-5 h-5" />, path: '/admin/notices' },
        { label: 'Reviews', icon: <MessageSquare className="w-5 h-5" />, path: '/admin/reviews' },
      ],
    },
    {
      title: 'Consultations',
      items: [
        { label: 'Calls & Reports', icon: <Phone className="w-5 h-5" />, path: '/admin/calls' },
        { label: 'Live Sessions', icon: <Video className="w-5 h-5" />, path: '/admin/live-sessions' },
      ],
    },
    {
      title: 'Commerce',
      items: [
        { label: 'Products', icon: <ShoppingBag className="w-5 h-5" />, path: '/admin/products' },
        { label: 'Orders', icon: <Package className="w-5 h-5" />, path: '/admin/orders', badge: '8' },
        { label: 'Withdrawals', icon: <CreditCard className="w-5 h-5" />, path: '/admin/withdrawals', badge: '4' },
      ],
    },
    {
      title: 'System',
      items: [
        { label: 'Reports', icon: <FileText className="w-5 h-5" />, path: '/admin/reports' },
        { label: 'Moderation', icon: <Gavel className="w-5 h-5" />, path: '/admin/moderation' },
        { label: 'Alerts', icon: <AlertTriangle className="w-5 h-5" />, path: '/admin/alerts' },
        { label: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/admin/settings' },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <aside className="w-64 h-screen bg-card border-r border-border flex flex-col sticky top-0">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h2 className="font-display font-bold text-foreground">Admin Panel</h2>
            <p className="text-xs text-muted-foreground">Platform Control</p>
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
