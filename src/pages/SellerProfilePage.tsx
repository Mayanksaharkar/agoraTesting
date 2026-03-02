import { useState } from 'react';
import { User, Camera, MapPin, Phone, Mail, Building2, Edit, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const profile = {
  businessName: 'Shree Ganesh Puja Samagri',
  ownerName: 'Rajesh Kumar',
  email: 'rajesh@pujastore.com',
  phone: '+91 9876543210',
  businessType: 'Proprietorship',
  gstNumber: '27AADCB2230M1ZW',
  description: 'Premium quality puja items, rudraksha, gemstones and spiritual products since 2018. We specialize in authentic religious items sourced directly from trusted suppliers across India.',
  address: '45, Laxmi Market, M.G. Road',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001',
  kycStatus: 'verified',
  joinedDate: 'March 2024',
  totalProducts: 48,
  totalOrders: 342,
  rating: 4.6,
};

export default function SellerProfilePage() {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">My Profile</h1>
            <p className="text-xs text-muted-foreground">Manage your business information</p>
          </div>
          <Button variant={editing ? 'default' : 'outline'} onClick={() => setEditing(!editing)} className={editing ? 'gold-gradient text-primary-foreground' : ''}>
            {editing ? <><Save className="w-4 h-4 mr-2" />Save Changes</> : <><Edit className="w-4 h-4 mr-2" />Edit Profile</>}
          </Button>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Profile Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-2xl bg-secondary flex items-center justify-center text-3xl">🏪</div>
                {editing && (
                  <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-xl font-bold">{profile.businessName}</h2>
                  <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">KYC Verified</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{profile.ownerName} • {profile.businessType}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{profile.city}, {profile.state}</span>
                  <span className="flex items-center gap-1"><Building2 className="w-3 h-3" />Since {profile.joinedDate}</span>
                </div>
              </div>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: 'Products', value: profile.totalProducts },
                { label: 'Orders', value: profile.totalOrders },
                { label: 'Rating', value: `${profile.rating} ★` },
              ].map((s) => (
                <div key={s.label} className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="business">
          <TabsList>
            <TabsTrigger value="business">Business Info</TabsTrigger>
            <TabsTrigger value="contact">Contact Details</TabsTrigger>
            <TabsTrigger value="address">Address</TabsTrigger>
          </TabsList>

          <TabsContent value="business" className="mt-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Business Name</Label>
                    <Input value={profile.businessName} disabled={!editing} />
                  </div>
                  <div className="space-y-2">
                    <Label>Business Type</Label>
                    <Input value={profile.businessType} disabled={!editing} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>GST Number</Label>
                  <Input value={profile.gstNumber} disabled={!editing} />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea value={profile.description} disabled={!editing} rows={4} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="mt-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label>Owner Name</Label>
                  <Input value={profile.ownerName} disabled={!editing} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input value={profile.email} disabled={!editing} className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input value={profile.phone} disabled={!editing} className="pl-10" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="address" className="mt-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label>Street Address</Label>
                  <Textarea value={profile.address} disabled={!editing} rows={2} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input value={profile.city} disabled={!editing} />
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Input value={profile.state} disabled={!editing} />
                  </div>
                  <div className="space-y-2">
                    <Label>Pincode</Label>
                    <Input value={profile.pincode} disabled={!editing} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
