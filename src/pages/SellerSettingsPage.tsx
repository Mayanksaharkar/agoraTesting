import { useState } from 'react';
import { Settings, Sun, Moon, Monitor, Bell, Shield, Globe, Palette, Volume2, LogOut, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useNavigate } from 'react-router-dom';

export default function SellerSettingsPage() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState({
    newOrder: true,
    orderUpdate: true,
    lowStock: true,
    reviews: true,
    promotions: false,
    systemUpdates: true,
  });
  const [privacy, setPrivacy] = useState({
    showStoreName: true,
    showPhone: false,
    twoFactor: false,
  });

  const toggleNotif = (key: keyof typeof notifications) => setNotifications({ ...notifications, [key]: !notifications[key] });
  const togglePrivacy = (key: keyof typeof privacy) => setPrivacy({ ...privacy, [key]: !privacy[key] });

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
            <Settings className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-foreground">Settings</h1>
            <p className="text-xs text-muted-foreground">Manage your store preferences</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6 max-w-3xl">
        {/* Appearance */}
        <Card>
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Palette className="w-4 h-4" />Appearance</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Theme</Label>
              <div className="flex gap-2">
                {[{ v: 'light', icon: <Sun className="w-4 h-4" /> }, { v: 'dark', icon: <Moon className="w-4 h-4" /> }, { v: 'system', icon: <Monitor className="w-4 h-4" /> }].map((t) => (
                  <Button key={t.v} variant={theme === t.v ? 'default' : 'outline'} size="sm" onClick={() => setTheme(t.v)} className={theme === t.v ? 'gold-gradient text-primary-foreground' : ''}>{t.icon}</Button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label>Language</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी</SelectItem>
                  <SelectItem value="mr">मराठी</SelectItem>
                  <SelectItem value="gu">ગુજરાતી</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Bell className="w-4 h-4" />Notification Preferences</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'newOrder' as const, label: 'New Order Alerts', desc: 'Get notified when you receive a new order' },
              { key: 'orderUpdate' as const, label: 'Order Status Updates', desc: 'Shipping and delivery status changes' },
              { key: 'lowStock' as const, label: 'Low Stock Alerts', desc: 'Notify when products are running low' },
              { key: 'reviews' as const, label: 'Product Reviews', desc: 'When customers leave product reviews' },
              { key: 'promotions' as const, label: 'Promotional Updates', desc: 'Platform deals and marketing tips' },
              { key: 'systemUpdates' as const, label: 'System Updates', desc: 'Policy changes and platform updates' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch checked={notifications[item.key]} onCheckedChange={() => toggleNotif(item.key)} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Shield className="w-4 h-4" />Privacy & Security</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'showStoreName' as const, label: 'Show Store Name Publicly', desc: 'Display your store name on product listings' },
              { key: 'showPhone' as const, label: 'Show Phone Number', desc: 'Allow customers to see your phone number' },
              { key: 'twoFactor' as const, label: 'Two-Factor Authentication', desc: 'Add extra security to your account' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch checked={privacy[item.key]} onCheckedChange={() => togglePrivacy(item.key)} />
              </div>
            ))}
            <Separator />
            <Button variant="outline" size="sm" onClick={() => navigate('/seller/change-password')}>Change Password</Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2 text-destructive"><AlertTriangle className="w-4 h-4" />Danger Zone</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Logout from All Devices</p>
                <p className="text-xs text-muted-foreground">This will sign you out everywhere</p>
              </div>
              <Button variant="outline" size="sm">Logout All</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Deactivate Store</p>
                <p className="text-xs text-muted-foreground">Temporarily hide your products</p>
              </div>
              <Button variant="destructive" size="sm">Deactivate</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
