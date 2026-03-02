import { useState } from 'react';
import { Camera, Mail, Phone, MapPin, Calendar, Edit2, Save, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const dummyUser = {
  name: 'Rahul Kumar',
  email: 'rahul.kumar@gmail.com',
  phone: '+91 98765 43210',
  gender: 'Male',
  dob: '1995-03-21',
  zodiac: 'Aries',
  address: 'Mumbai, Maharashtra, India',
  bio: 'Passionate about Vedic astrology and cosmic wisdom.',
  joinedDate: 'January 2024',
  totalCalls: 47,
  totalSpent: 12500,
  favouriteAstrologers: 5,
};

export default function UserProfilePage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(dummyUser);

  const handleSave = () => {
    setIsEditing(false);
    toast({ title: 'Profile Updated', description: 'Your profile has been updated successfully.' });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-display">My Profile</h1>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="outline">
            <Edit2 className="w-4 h-4 mr-2" /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={() => setIsEditing(false)} variant="outline"><X className="w-4 h-4 mr-1" /> Cancel</Button>
            <Button onClick={handleSave} className="gold-gradient text-primary-foreground"><Save className="w-4 h-4 mr-1" /> Save</Button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">RK</AvatarFallback>
              </Avatar>
              {isEditing && (
                <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-primary-foreground shadow-lg">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-xl font-bold">{profile.name}</h2>
              <p className="text-muted-foreground text-sm">{profile.bio}</p>
              <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                <Badge variant="outline">♈ {profile.zodiac}</Badge>
                <Badge variant="secondary">Member since {profile.joinedDate}</Badge>
              </div>
            </div>
            <div className="flex gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">{profile.totalCalls}</p>
                <p className="text-xs text-muted-foreground">Calls</p>
              </div>
              <Separator orientation="vertical" className="h-10" />
              <div>
                <p className="text-2xl font-bold">₹{(profile.totalSpent / 1000).toFixed(1)}k</p>
                <p className="text-xs text-muted-foreground">Spent</p>
              </div>
              <Separator orientation="vertical" className="h-10" />
              <div>
                <p className="text-2xl font-bold">{profile.favouriteAstrologers}</p>
                <p className="text-xs text-muted-foreground">Favorites</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="privacy">Privacy & Security</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="mt-4">
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs flex items-center gap-1"><Mail className="w-3 h-3" /> Email</Label>
                  {isEditing ? (
                    <Input className="mt-1" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                  ) : (
                    <p className="font-medium mt-1">{profile.email}</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs flex items-center gap-1"><Phone className="w-3 h-3" /> Phone</Label>
                  {isEditing ? (
                    <Input className="mt-1" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
                  ) : (
                    <p className="font-medium mt-1">{profile.phone}</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> Date of Birth</Label>
                  {isEditing ? (
                    <Input type="date" className="mt-1" value={profile.dob} onChange={e => setProfile(p => ({ ...p, dob: e.target.value }))} />
                  ) : (
                    <p className="font-medium mt-1">{new Date(profile.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Gender</Label>
                  {isEditing ? (
                    <select className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 text-sm"
                      value={profile.gender} onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))}>
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  ) : (
                    <p className="font-medium mt-1">{profile.gender}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <Label className="text-muted-foreground text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> Address</Label>
                  {isEditing ? (
                    <Input className="mt-1" value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} />
                  ) : (
                    <p className="font-medium mt-1">{profile.address}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="mt-4">
          <Card>
            <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Language</p>
                  <p className="text-xs text-muted-foreground">Preferred communication language</p>
                </div>
                <Badge>English</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Notification Sound</p>
                  <p className="text-xs text-muted-foreground">Play sound for new notifications</p>
                </div>
                <Badge variant="secondary">On</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Auto-deduct from Wallet</p>
                  <p className="text-xs text-muted-foreground">Automatically pay from wallet balance</p>
                </div>
                <Badge variant="secondary">On</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="mt-4">
          <Card>
            <CardHeader><CardTitle>Privacy & Security</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Two-Factor Authentication</p>
                  <p className="text-xs text-muted-foreground">Add extra security to your account</p>
                </div>
                <Button size="sm" variant="outline">Enable</Button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Profile Visibility</p>
                  <p className="text-xs text-muted-foreground">Control who can see your profile</p>
                </div>
                <Badge>Private</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-sm">Delete Account</p>
                  <p className="text-xs text-muted-foreground">Permanently remove your account and data</p>
                </div>
                <Button size="sm" variant="destructive">Delete</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
