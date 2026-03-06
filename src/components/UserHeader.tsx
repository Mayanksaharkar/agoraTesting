import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, Search, Bell, User, X, Phone, Sparkles, ChevronDown, LogOut,
  Home, Star, Video, MessageCircle, Sun, Calendar, BookOpen, GraduationCap,
  Notebook, ShoppingBag, ShoppingCart, Package, Wallet, Clock, Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface DropdownItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
}

interface NavDropdown {
  label: string;
  items: DropdownItem[];
}

export default function UserHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mainLinks = [
    { label: 'Home', path: '/user/home', icon: <Home className="w-4 h-4" /> },
    { label: 'Astrologers', path: '/user/astrologers', icon: <Star className="w-4 h-4" /> },
  ];

  const dropdowns: NavDropdown[] = [
    {
      label: 'Astrology',
      items: [
        { label: 'Free Services', icon: <Sun className="w-4 h-4" />, path: '/user/horoscope' },
        { label: 'Kundali', icon: <Calendar className="w-4 h-4" />, path: '/user/kundali' },
        { label: 'AI Astrologer', icon: <Sparkles className="w-4 h-4" />, path: '/user/ai-astrologer', badge: 'New' },
        { label: 'Remedies', icon: <Sparkles className="w-4 h-4" />, path: '/user/remedies' },
        { label: 'Live Sessions', icon: <Video className="w-4 h-4" />, path: '/user/dashboard' },
        { label: 'Chat', icon: <MessageCircle className="w-4 h-4" />, path: '/user/chat' },
      ],
    },
    {
      label: 'Learn',
      items: [
        { label: 'Courses', icon: <BookOpen className="w-4 h-4" />, path: '/user/courses' },
        { label: 'My Courses', icon: <GraduationCap className="w-4 h-4" />, path: '/user/my-courses' },
        { label: 'Books', icon: <BookOpen className="w-4 h-4" />, path: '/user/books', badge: 'Explore' },
        { label: 'My Books', icon: <BookOpen className="w-4 h-4" />, path: '/user/my-books' },
        { label: 'Blogs', icon: <Notebook className="w-4 h-4" />, path: '/user/blogs' },
      ],
    },
    {
      label: 'Shop',
      items: [
        { label: 'Astro Shop', icon: <ShoppingBag className="w-4 h-4" />, path: '/user/shop' },
        { label: 'Cart', icon: <ShoppingCart className="w-4 h-4" />, path: '/user/cart', badge: '3' },
        { label: 'My Orders', icon: <Package className="w-4 h-4" />, path: '/user/orders' },
      ],
    },
  ];

  const accountItems: DropdownItem[] = [
    { label: 'My Profile', icon: <User className="w-4 h-4" />, path: '/user/profile' },
    { label: 'Wallet', icon: <Wallet className="w-4 h-4" />, path: '/user/wallet' },
    { label: 'My Bookings', icon: <Notebook className="w-4 h-4" />, path: '/user/bookings' },
    { label: 'Call History', icon: <Clock className="w-4 h-4" />, path: '/user/calls/history' },
    { label: 'Notifications', icon: <Bell className="w-4 h-4" />, path: '/user/notifications', badge: '3' },
    { label: 'Settings', icon: <Settings className="w-4 h-4" />, path: '/user/settings' },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');
  const isDropdownActive = (items: DropdownItem[]) => items.some(i => isActive(i.path));

  // Close dropdown on outside click
  useEffect(() => {
    const handler = () => setOpenDropdown(null);
    if (openDropdown) document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [openDropdown]);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); setOpenDropdown(null); }, [location.pathname]);

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-yellow-50/95 backdrop-blur-sm border-b border-emerald-100">
      {/* Main bar */}
      <div className="max-w-7xl mx-auto flex items-center justify-between h-14 px-4">
        {/* Logo */}
        <button onClick={() => navigate('/user/home')} className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold font-display text-emerald-900 hidden sm:inline">Ek Bhavishya</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-8">
          {/* Main links */}
          {mainLinks.map(link => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={cn(
                'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive(link.path)
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900'
              )}
            >
              {link.label}
            </button>
          ))}

          {/* Dropdown menus */}
          {dropdowns.map(dd => (
            <div
              key={dd.label}
              className="relative"
              onMouseEnter={() => handleDropdownEnter(dd.label)}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={cn(
                  'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isDropdownActive(dd.items)
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900'
                )}
              >
                {dd.label}
                <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', openDropdown === dd.label && 'rotate-180')} />
              </button>

              {openDropdown === dd.label && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-emerald-100 py-2 z-50">
                  {dd.items.map(item => (
                    <button
                      key={item.path}
                      onClick={() => { navigate(item.path); setOpenDropdown(null); }}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                        isActive(item.path)
                          ? 'bg-emerald-50 text-emerald-900 font-medium'
                          : 'text-emerald-700 hover:bg-emerald-50'
                      )}
                    >
                      {item.icon}
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-emerald-100 text-emerald-700">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-1.5">
          {showSearch ? (
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search..."
                className="w-40 sm:w-56 h-8 text-sm bg-white border-emerald-200 rounded-lg"
                autoFocus
              />
              <button onClick={() => setShowSearch(false)} className="p-1.5 rounded-lg hover:bg-emerald-100">
                <X className="w-4 h-4 text-emerald-700" />
              </button>
            </div>
          ) : (
            <>
              <button onClick={() => setShowSearch(true)} className="p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                <Search className="w-[18px] h-[18px] text-emerald-700" />
              </button>

              <button onClick={() => navigate('/user/notifications')} className="p-2 rounded-lg hover:bg-emerald-100 transition-colors relative">
                <Bell className="w-[18px] h-[18px] text-emerald-700" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              <button onClick={() => navigate('/user/wallet')} className="p-2 rounded-lg hover:bg-emerald-100 transition-colors hidden sm:flex">
                <Wallet className="w-[18px] h-[18px] text-emerald-700" />
              </button>

              {/* Account dropdown (desktop) */}
              <div
                className="relative hidden lg:block"
                onMouseEnter={() => handleDropdownEnter('account')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <ChevronDown className="w-3 h-3 text-emerald-600" />
                </button>

                {openDropdown === 'account' && (
                  <div className="absolute top-full right-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-emerald-100 py-2 z-50">
                    {/* User info */}
                    <div className="px-4 py-3 border-b border-emerald-100">
                      <p className="text-sm font-semibold text-emerald-900">{user?.name || 'Explorer'}</p>
                      <p className="text-xs text-emerald-500">{user?.email || 'user@ekbhavishya.com'}</p>
                    </div>
                    {accountItems.map(item => (
                      <button
                        key={item.path}
                        onClick={() => { navigate(item.path); setOpenDropdown(null); }}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                          isActive(item.path)
                            ? 'bg-emerald-50 text-emerald-900 font-medium'
                            : 'text-emerald-700 hover:bg-emerald-50'
                        )}
                      >
                        {item.icon}
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-red-100 text-red-600">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    ))}
                    <div className="border-t border-emerald-100 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* CTA button (desktop) */}
              <Button
                size="sm"
                onClick={() => navigate('/user/astrologers')}
                className="hidden xl:flex bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 rounded-lg gap-1.5 ml-1"
              >
                <Phone className="w-3.5 h-3.5" />
                Talk to Expert
              </Button>

              {/* Hamburger (mobile) */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg hover:bg-emerald-100 transition-colors lg:hidden"
              >
                {mobileOpen ? <X className="w-5 h-5 text-emerald-800" /> : <Menu className="w-5 h-5 text-emerald-800" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-emerald-100 bg-white max-h-[calc(100vh-3.5rem)] overflow-y-auto">
          {/* Main links */}
          <div className="p-3 space-y-0.5">
            {mainLinks.map(link => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors',
                  isActive(link.path)
                    ? 'bg-emerald-600 text-white font-medium'
                    : 'text-emerald-700 hover:bg-emerald-50'
                )}
              >
                {link.icon}
                {link.label}
              </button>
            ))}
          </div>

          {/* Dropdown sections */}
          {dropdowns.map(dd => (
            <div key={dd.label} className="border-t border-emerald-50">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 px-7 pt-3 pb-1">{dd.label}</p>
              <div className="px-3 pb-2 space-y-0.5">
                {dd.items.map(item => (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors',
                      isActive(item.path)
                        ? 'bg-emerald-600 text-white font-medium'
                        : 'text-emerald-700 hover:bg-emerald-50'
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className={cn(
                        'px-1.5 py-0.5 text-[10px] font-semibold rounded-full',
                        isActive(item.path) ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Account section */}
          <div className="border-t border-emerald-50">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 px-7 pt-3 pb-1">Account</p>
            <div className="px-3 pb-2 space-y-0.5">
              {accountItems.map(item => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors',
                    isActive(item.path)
                      ? 'bg-emerald-600 text-white font-medium'
                      : 'text-emerald-700 hover:bg-emerald-50'
                  )}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      'px-1.5 py-0.5 text-[10px] font-semibold rounded-full',
                      isActive(item.path) ? 'bg-white/20 text-white' : 'bg-red-100 text-red-600'
                    )}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="border-t border-emerald-100 p-3">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
