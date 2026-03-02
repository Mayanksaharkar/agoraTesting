import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  User,
  ShieldCheck,
  Package,
  PlusCircle,
  ShoppingCart,
  FolderTree,
  Bell,
  Settings,
  LogOut,
  Store,
  BarChart3,
  Truck,
} from 'lucide-react';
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

const sections: NavSection[] = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, path: '/seller/dashboard' },
      { label: 'My Profile', icon: <User className="w-4 h-4" />, path: '/seller/profile' },
      { label: 'KYC Verification', icon: <ShieldCheck className="w-4 h-4" />, path: '/seller/kyc' },
    ],
  },
  {
    title: 'Products',
    items: [
      { label: 'All Products', icon: <Package className="w-4 h-4" />, path: '/seller/products' },
      { label: 'Add Product', icon: <PlusCircle className="w-4 h-4" />, path: '/seller/products/new' },
      { label: 'Categories', icon: <FolderTree className="w-4 h-4" />, path: '/seller/categories' },
    ],
  },
  {
    title: 'Orders & Sales',
    items: [
      { label: 'Orders', icon: <ShoppingCart className="w-4 h-4" />, path: '/seller/orders', badge: '3' },
      { label: 'Shipments', icon: <Truck className="w-4 h-4" />, path: '/seller/shipments' },
      { label: 'Analytics', icon: <BarChart3 className="w-4 h-4" />, path: '/seller/analytics' },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Notifications', icon: <Bell className="w-4 h-4" />, path: '/seller/notifications', badge: '4' },
      { label: 'Settings', icon: <Settings className="w-4 h-4" />, path: '/seller/settings' },
    ],
  },
];

export default function SellerSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/50 backdrop-blur-xl">
      {/* Brand */}
      <div className="px-6 h-16 flex items-center gap-3 border-b border-border">
        <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
          <Store className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-display font-bold text-sm">Seller Panel</h2>
          <p className="text-[10px] text-muted-foreground">Ek-Bhavishya Store</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {sections.map((section, sIdx) => (
          <div key={section.title}>
            {sIdx > 0 && <Separator className="my-3" />}
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </p>
            {section.items.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  isActive(item.path)
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {item.icon}
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="h-5 min-w-[20px] text-[10px]">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-border">
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
