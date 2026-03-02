import { useState } from 'react';
import { User, Camera, Star, Phone, Video, MessageCircle, Award, MapPin, Languages, Calendar, Edit, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';

const profileData = {
  name: 'Pandit Rajesh Sharma',
  pseudonym: 'Guru Rajesh',
  email: 'rajesh.sharma@astro.com',
  phone: '+91 98765 43210',
  gender: 'Male',
  dob: '1978-03-15',
  experience: 18,
  about: 'Expert Vedic astrologer with 18 years of experience in Kundali reading, Vastu Shastra, and gemstone consultation. Specializing in career guidance and relationship compatibility analysis.',
  languages: ['Hindi', 'English', 'Sanskrit'],
  skills: ['Vedic Astrology', 'Kundali Reading', 'Vastu Shastra', 'Gemstone Consultation', 'Numerology', 'Palmistry'],
  verificationStatus: 'Verified',
  rating: 4.7,
  totalReviews: 342,
  totalCalls: 1856,
  totalEarnings: 485000,
  referralCode: 'RAJESH2024',
  profileCompletion: 85,
};

export default function AstrologerProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(profileData);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">My Profile</h1>
            <p className="text-xs text-muted-foreground">Manage your professional profile</p>
          </div>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? 'destructive' : 'default'}
            className={!isEditing ? 'gold-gradient text-primary-foreground' : ''}
          >
            {isEditing ? <><X className="w-4 h-4 mr-2" />Cancel</> : <><Edit className="w-4 h-4 mr-2" />Edit Profile</>}
          </Button>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-3xl">🧑‍🦱</div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Camera className="w-4 h-4 text-primary-foreground" />
                </button>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-display font-bold">{profile.name}</h2>
                <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/30">
                  <Award className="w-3 h-3 mr-1" /> {profile.verificationStatus}
                </Badge>
              </div>
              <p className="text-muted-foreground mt-1">"{profile.pseudonym}"</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{profile.rating}</span>
                  <span className="text-muted-foreground text-sm">({profile.totalReviews} reviews)</span>
                </div>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{profile.experience} yrs experience</span>
              </div>
              {/* Profile Completion */}
              <div className="mt-4 max-w-sm">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Profile Completion</span>
                  <span className="font-medium">{profile.profileCompletion}%</span>
                </div>
                <Progress value={profile.profileCompletion} className="h-2" />
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            {[
              { label: 'Total Calls', value: profile.totalCalls.toLocaleString(), icon: <Phone className="w-4 h-4" /> },
              { label: 'Reviews', value: profile.totalReviews.toLocaleString(), icon: <Star className="w-4 h-4" /> },
              { label: 'Earnings', value: `₹${(profile.totalEarnings / 1000).toFixed(1)}k`, icon: <Award className="w-4 h-4" /> },
              { label: 'Referral Code', value: profile.referralCode, icon: <User className="w-4 h-4" /> },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 bg-secondary/50 rounded-lg">
                <div className="flex justify-center mb-1 text-muted-foreground">{stat.icon}</div>
                <p className="font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="personal" className="space-y-4">
          <TabsList>
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Full Name</label>
                    {isEditing ? <Input defaultValue={profile.name} className="mt-1" /> : <p className="font-medium mt-1">{profile.name}</p>}
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Pseudonym</label>
                    {isEditing ? <Input defaultValue={profile.pseudonym} className="mt-1" /> : <p className="font-medium mt-1">{profile.pseudonym}</p>}
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Email</label>
                    <p className="font-medium mt-1">{profile.email}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Phone</label>
                    <p className="font-medium mt-1">{profile.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Gender</label>
                    <p className="font-medium mt-1">{profile.gender}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Date of Birth</label>
                    <p className="font-medium mt-1">{new Date(profile.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">About</label>
                  {isEditing ? <Textarea defaultValue={profile.about} className="mt-1" rows={4} /> : <p className="mt-1 text-sm leading-relaxed">{profile.about}</p>}
                </div>
                {isEditing && (
                  <Button className="gold-gradient text-primary-foreground">
                    <Save className="w-4 h-4 mr-2" />Save Changes
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="professional">
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-base">Languages</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map((l) => <Badge key={l} variant="secondary">{l}</Badge>)}
                    {isEditing && <Badge variant="outline" className="cursor-pointer border-dashed">+ Add Language</Badge>}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Skills & Specializations</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
                    {isEditing && <Badge variant="outline" className="cursor-pointer border-dashed">+ Add Skill</Badge>}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Service Preferences</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: 'Accept Audio Calls', icon: <Phone className="w-4 h-4" />, enabled: true },
                    { label: 'Accept Video Calls', icon: <Video className="w-4 h-4" />, enabled: true },
                    { label: 'Accept Chat Sessions', icon: <MessageCircle className="w-4 h-4" />, enabled: true },
                  ].map((svc) => (
                    <div key={svc.label} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {svc.icon}
                        <span className="text-sm font-medium">{svc.label}</span>
                      </div>
                      <Switch defaultChecked={svc.enabled} disabled={!isEditing} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardContent className="pt-6 space-y-4">
                {[
                  { label: 'Aadhar Card', status: 'Verified', file: 'aadhar_card.pdf' },
                  { label: 'PAN Card', status: 'Verified', file: 'pan_card.pdf' },
                  { label: 'Educational Certificates', status: 'Verified', file: '3 documents uploaded' },
                ].map((doc) => (
                  <div key={doc.label} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div>
                      <p className="font-medium">{doc.label}</p>
                      <p className="text-xs text-muted-foreground">{doc.file}</p>
                    </div>
                    <Badge variant="default" className="bg-green-500/20 text-green-400">{doc.status}</Badge>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">Documents can only be re-uploaded by contacting support.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
