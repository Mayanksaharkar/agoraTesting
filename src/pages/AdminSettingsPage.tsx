import { useState } from 'react';
import { Settings, Save, Globe, IndianRupee, Shield, Bell, Clock, Percent, Users, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Platform Settings</h1>
          <p className="text-muted-foreground">Configure platform settings and preferences</p>
        </div>
        <Button><Save className="w-4 h-4 mr-2" />Save Changes</Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="general"><Globe className="w-4 h-4 mr-1.5" />General</TabsTrigger>
          <TabsTrigger value="financial"><IndianRupee className="w-4 h-4 mr-1.5" />Financial</TabsTrigger>
          <TabsTrigger value="calls"><Phone className="w-4 h-4 mr-1.5" />Calls</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="w-4 h-4 mr-1.5" />Notifications</TabsTrigger>
          <TabsTrigger value="security"><Shield className="w-4 h-4 mr-1.5" />Security</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="mt-4 space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Platform Information</CardTitle>
              <CardDescription>Basic platform configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Platform Name</Label><Input defaultValue="Ek Bhavishya" /></div>
                <div><Label>Support Email</Label><Input defaultValue="support@ekbhavishya.com" /></div>
                <div><Label>Support Phone</Label><Input defaultValue="+91-1800-123-4567" /></div>
                <div><Label>Website URL</Label><Input defaultValue="https://ekbhavishya.com" /></div>
              </div>
              <div>
                <Label>Platform Description</Label>
                <Textarea defaultValue="India's premier astrology consultation platform connecting users with verified astrologers for personalized readings, remedies, and guidance." rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Feature Toggles</CardTitle>
              <CardDescription>Enable or disable platform features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'E-Commerce Module', desc: 'Allow sellers to list and sell products', enabled: true },
                { label: 'Live Sessions', desc: 'Allow astrologers to host live sessions', enabled: true },
                { label: 'Blog Module', desc: 'Allow astrologers to publish blog posts', enabled: true },
                { label: 'Video Calls', desc: 'Enable video consultations', enabled: true },
                { label: 'Remedy Services', desc: 'Allow astrologers to offer remedy services', enabled: true },
                { label: 'Maintenance Mode', desc: 'Show maintenance page to all users', enabled: false },
              ].map((f) => (
                <div key={f.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{f.label}</p>
                    <p className="text-xs text-muted-foreground">{f.desc}</p>
                  </div>
                  <Switch defaultChecked={f.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Settings */}
        <TabsContent value="financial" className="mt-4 space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Percent className="w-4 h-4" /> Commission Settings</CardTitle>
              <CardDescription>Configure platform commission rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Consultation Commission (%)</Label><Input type="number" defaultValue="20" /><p className="text-xs text-muted-foreground mt-1">Platform takes 20% of each consultation</p></div>
                <div><Label>Product Sale Commission (%)</Label><Input type="number" defaultValue="15" /><p className="text-xs text-muted-foreground mt-1">Platform takes 15% of each product sale</p></div>
                <div><Label>Course Sale Commission (%)</Label><Input type="number" defaultValue="25" /><p className="text-xs text-muted-foreground mt-1">Platform takes 25% of each course enrollment</p></div>
                <div><Label>Remedy Service Commission (%)</Label><Input type="number" defaultValue="30" /><p className="text-xs text-muted-foreground mt-1">Platform takes 30% of remedy services</p></div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><IndianRupee className="w-4 h-4" /> Withdrawal Settings</CardTitle>
              <CardDescription>Configure withdrawal policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Minimum Withdrawal (₹)</Label><Input type="number" defaultValue="100" /></div>
                <div><Label>Maximum Withdrawal (₹)</Label><Input type="number" defaultValue="50000" /></div>
                <div>
                  <Label>Processing Time</Label>
                  <Select defaultValue="3">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Business Day</SelectItem>
                      <SelectItem value="2">2 Business Days</SelectItem>
                      <SelectItem value="3">3 Business Days</SelectItem>
                      <SelectItem value="5">5 Business Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Auto-Approve Below (₹)</Label>
                  <Input type="number" defaultValue="1000" />
                  <p className="text-xs text-muted-foreground mt-1">Auto-approve withdrawals below this amount</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Call Settings */}
        <TabsContent value="calls" className="mt-4 space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Phone className="w-4 h-4" /> Call Configuration</CardTitle>
              <CardDescription>Configure consultation call settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Min Call Duration (seconds)</Label><Input type="number" defaultValue="60" /></div>
                <div><Label>Max Call Duration (minutes)</Label><Input type="number" defaultValue="120" /></div>
                <div><Label>Min Rate per Minute (₹)</Label><Input type="number" defaultValue="5" /></div>
                <div><Label>Max Rate per Minute (₹)</Label><Input type="number" defaultValue="100" /></div>
                <div><Label>Free Trial Duration (seconds)</Label><Input type="number" defaultValue="30" /></div>
                <div><Label>Low Balance Warning (₹)</Label><Input type="number" defaultValue="50" /></div>
              </div>
              <div className="space-y-3 pt-2">
                {[
                  { label: 'Auto-deduct Wallet', desc: 'Automatically deduct from wallet during call', enabled: true },
                  { label: 'Call Recording', desc: 'Record all calls for quality assurance', enabled: false },
                  { label: 'Allow Missed Call Retry', desc: 'Allow users to retry missed calls automatically', enabled: true },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                    <Switch defaultChecked={s.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="mt-4 space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Bell className="w-4 h-4" /> Notification Channels</CardTitle>
              <CardDescription>Configure notification delivery</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Email Notifications', desc: 'Send notifications via email', enabled: true },
                { label: 'SMS Notifications', desc: 'Send notifications via SMS', enabled: true },
                { label: 'Push Notifications', desc: 'Send mobile push notifications', enabled: true },
                { label: 'In-App Notifications', desc: 'Show notifications within the app', enabled: true },
                { label: 'Admin Alert Emails', desc: 'Send critical alerts to admin email', enabled: true },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between">
                  <div><p className="text-sm font-medium">{n.label}</p><p className="text-xs text-muted-foreground">{n.desc}</p></div>
                  <Switch defaultChecked={n.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="mt-4 space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Shield className="w-4 h-4" /> Security Configuration</CardTitle>
              <CardDescription>Configure security policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Max Login Attempts</Label><Input type="number" defaultValue="5" /></div>
                <div>
                  <Label>Lockout Duration</Label>
                  <Select defaultValue="30">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="1440">24 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Session Timeout (minutes)</Label><Input type="number" defaultValue="60" /></div>
                <div><Label>OTP Expiry (seconds)</Label><Input type="number" defaultValue="300" /></div>
              </div>
              <div className="space-y-3 pt-2">
                {[
                  { label: 'Two-Factor Authentication', desc: 'Require 2FA for admin login', enabled: true },
                  { label: 'IP Whitelisting', desc: 'Restrict admin access to whitelisted IPs', enabled: false },
                  { label: 'Rate Limiting', desc: 'Enable API rate limiting', enabled: true },
                  { label: 'CORS Protection', desc: 'Enable strict CORS policies', enabled: true },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                    <Switch defaultChecked={s.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Admin IP Whitelist</CardTitle>
              <CardDescription>Manage whitelisted IP addresses (when enabled)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {['203.0.113.10', '198.51.100.25', '192.168.1.0/24'].map((ip) => (
                  <div key={ip} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <code className="text-sm">{ip}</code>
                    <Button variant="ghost" size="sm" className="text-xs text-destructive">Remove</Button>
                  </div>
                ))}
                <div className="flex gap-2 mt-2">
                  <Input placeholder="Enter IP address or CIDR" className="flex-1" />
                  <Button variant="outline" size="sm">Add IP</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
