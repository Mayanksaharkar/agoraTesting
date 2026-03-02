import { useState } from 'react';
import { Settings, Sun, Moon, Monitor, Bell, Shield, Globe, LogOut, Trash2, Volume2, Eye, Lock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

export default function AstrologerSettingsPage() {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center">
          <div>
            <h1 className="font-display font-bold text-foreground">Settings</h1>
            <p className="text-xs text-muted-foreground">Configure your portal preferences</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6 max-w-3xl">
        {/* Appearance */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Sun className="w-4 h-4" /> Appearance</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Theme</p>
                <p className="text-xs text-muted-foreground">Choose your preferred color scheme</p>
              </div>
              <div className="flex gap-2">
                {[
                  { value: 'light', icon: <Sun className="w-4 h-4" />, label: 'Light' },
                  { value: 'dark', icon: <Moon className="w-4 h-4" />, label: 'Dark' },
                  { value: 'system', icon: <Monitor className="w-4 h-4" />, label: 'System' },
                ].map((t) => (
                  <Button key={t.value} size="sm" variant={theme === t.value ? 'default' : 'outline'} onClick={() => setTheme(t.value)}>
                    {t.icon}<span className="ml-1">{t.label}</span>
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Language</p>
                <p className="text-xs text-muted-foreground">Select portal language</p>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                  <SelectItem value="te">తెలుగు</SelectItem>
                  <SelectItem value="mr">मराठी</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Sound Effects</p>
                <p className="text-xs text-muted-foreground">Play sounds for calls and notifications</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Bell className="w-4 h-4" /> Notification Preferences</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Incoming call alerts', desc: 'Browser and sound notifications for calls', defaultChecked: true },
              { label: 'New booking alerts', desc: 'Notify when a user books your service', defaultChecked: true },
              { label: 'Chat messages', desc: 'Alert for new chat messages', defaultChecked: true },
              { label: 'Earnings updates', desc: 'Notify on payment credits and withdrawals', defaultChecked: true },
              { label: 'New reviews', desc: 'Alert when you receive a review', defaultChecked: true },
              { label: 'Promotional emails', desc: 'Platform updates and marketing communications', defaultChecked: false },
              { label: 'Daily earnings summary', desc: 'Receive daily earnings report via email', defaultChecked: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.defaultChecked} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Shield className="w-4 h-4" /> Privacy & Security</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Show online status', desc: 'Let users see when you\'re available', defaultChecked: true },
              { label: 'Show earnings publicly', desc: 'Display earnings badges on your profile', defaultChecked: false },
              { label: 'Two-factor authentication', desc: 'Require OTP on login for security', defaultChecked: false },
              { label: 'Allow profile discovery', desc: 'Appear in search results and recommendations', defaultChecked: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.defaultChecked} />
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium">Change Password</p>
                <p className="text-xs text-muted-foreground">Update your account password</p>
              </div>
              <Button size="sm" variant="outline"><Lock className="w-3 h-3 mr-1" />Change</Button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader><CardTitle className="text-base text-destructive">Danger Zone</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium">Logout from all devices</p>
                <p className="text-xs text-muted-foreground">End all active sessions</p>
              </div>
              <Button size="sm" variant="outline"><LogOut className="w-3 h-3 mr-1" />Logout All</Button>
            </div>
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium text-destructive">Deactivate Account</p>
                <p className="text-xs text-muted-foreground">Temporarily hide your profile and stop receiving calls</p>
              </div>
              <Button size="sm" variant="destructive"><Trash2 className="w-3 h-3 mr-1" />Deactivate</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
