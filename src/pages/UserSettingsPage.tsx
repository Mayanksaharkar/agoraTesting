import { useState } from 'react';
import { Bell, Moon, Sun, Globe, Shield, Smartphone, Volume2, VolumeX, LogOut} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

type Toggle = { id: string; label: string; desc: string; enabled: boolean };

export default function UserSettingsPage() {
  const { toast } = useToast();

  const [notifications, setNotifications] = useState<Toggle[]>([
    { id: 'push', label: 'Push Notifications', desc: 'Receive push notifications on your device', enabled: true },
    { id: 'email', label: 'Email Notifications', desc: 'Receive updates via email', enabled: true },
    { id: 'sms', label: 'SMS Alerts', desc: 'Get important alerts via SMS', enabled: false },
    { id: 'promo', label: 'Promotional Messages', desc: 'Receive offers and discounts', enabled: true },
    { id: 'live', label: 'Live Session Alerts', desc: 'Notify when favorite astrologers go live', enabled: true },
    { id: 'reminder', label: 'Booking Reminders', desc: 'Remind before scheduled consultations', enabled: true },
  ]);

  const [privacy, setPrivacy] = useState<Toggle[]>([
    { id: 'profile', label: 'Profile Visible', desc: 'Allow astrologers to see your profile details', enabled: true },
    { id: 'history', label: 'Call History Visible', desc: 'Show call history to astrologers', enabled: false },
    { id: 'online', label: 'Online Status', desc: 'Show when you are online', enabled: true },
  ]);

  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  const [language, setLanguage] = useState('english');
  const [sound, setSound] = useState(true);

  const toggleNotif = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
  };

  const togglePrivacy = (id: string) => {
    setPrivacy(prev => prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const handleSave = () => {
    toast({ title: 'Settings Saved', description: 'Your preferences have been updated.' });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your preferences</p>
        </div>
        <Button onClick={handleSave} className="gold-gradient text-primary-foreground">Save Changes</Button>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Sun className="w-5 h-5" /> Appearance
          </CardTitle>
          <CardDescription>Customize how the app looks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Theme</label>
            <div className="flex gap-3">
              {[
                { id: 'light' as const, icon: Sun, label: 'Light' },
                { id: 'dark' as const, icon: Moon, label: 'Dark' },
                { id: 'system' as const, icon: Smartphone, label: 'System' },
              ].map(t => (
                <button key={t.id}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                    theme === t.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
                  }`}
                  onClick={() => setTheme(t.id)}>
                  <t.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Language</p>
                <p className="text-xs text-muted-foreground">App display language</p>
              </div>
            </div>
            <select className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              value={language} onChange={e => setLanguage(e.target.value)}>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
              <option value="bengali">Bengali</option>
            </select>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {sound ? <Volume2 className="w-4 h-4 text-muted-foreground" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
              <div>
                <p className="text-sm font-medium">Sound Effects</p>
                <p className="text-xs text-muted-foreground">Play sounds for calls and notifications</p>
              </div>
            </div>
            <button
              className={`w-11 h-6 rounded-full transition-colors ${sound ? 'bg-primary' : 'bg-muted'}`}
              onClick={() => setSound(!sound)}>
              <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${sound ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="w-5 h-5" /> Notifications
          </CardTitle>
          <CardDescription>Choose what you want to be notified about</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.map(n => (
            <div key={n.id} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">{n.label}</p>
                <p className="text-xs text-muted-foreground">{n.desc}</p>
              </div>
              <button
                className={`w-11 h-6 rounded-full transition-colors ${n.enabled ? 'bg-primary' : 'bg-muted'}`}
                onClick={() => toggleNotif(n.id)}>
                <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${n.enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="w-5 h-5" /> Privacy
          </CardTitle>
          <CardDescription>Control your privacy settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {privacy.map(p => (
            <div key={p.id} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">{p.label}</p>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
              <button
                className={`w-11 h-6 rounded-full transition-colors ${p.enabled ? 'bg-primary' : 'bg-muted'}`}
                onClick={() => togglePrivacy(p.id)}>
                <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${p.enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-500/20">
        <CardHeader>
          <CardTitle className="text-lg text-red-500">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Log out of all devices</p>
              <p className="text-xs text-muted-foreground">This will sign you out everywhere</p>
            </div>
            <Button variant="outline" size="sm"><LogOut className="w-4 h-4 mr-1" /> Logout All</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Delete Account</p>
              <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
            </div>
            <Button variant="destructive" size="sm">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
