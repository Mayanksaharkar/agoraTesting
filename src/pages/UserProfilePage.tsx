import { useState } from 'react';
import { Camera, Mail, Phone, MapPin, Calendar, Edit2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  const [activeTab, setActiveTab] = useState('personal');

  const handleSave = () => {
    setIsEditing(false);
    toast({ title: 'Profile Updated', description: 'Your profile has been updated successfully.' });
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold font-display text-emerald-950">My Profile</h1>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-sm h-9">
            <Edit2 className="w-3.5 h-3.5 mr-1.5" /> Edit
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={() => setIsEditing(false)} variant="outline" className="border-emerald-200 text-emerald-700 h-9 text-sm">
              <X className="w-3.5 h-3.5 mr-1" /> Cancel
            </Button>
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white h-9 text-sm">
              <Save className="w-3.5 h-3.5 mr-1" /> Save
            </Button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <div className="rounded-xl border border-emerald-100 bg-white p-5">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-2xl font-bold">
              RK
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-emerald-600 text-white shadow-lg">
                <Camera className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-lg font-bold text-emerald-900">{profile.name}</h2>
            <p className="text-emerald-600 text-sm">{profile.bio}</p>
            <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">♈ {profile.zodiac}</span>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">Since {profile.joinedDate}</span>
            </div>
          </div>
          <div className="flex gap-6 text-center">
            <div>
              <p className="text-xl font-bold text-emerald-900">{profile.totalCalls}</p>
              <p className="text-[11px] text-emerald-500">Calls</p>
            </div>
            <div className="w-px bg-emerald-100" />
            <div>
              <p className="text-xl font-bold text-emerald-900">₹{(profile.totalSpent / 1000).toFixed(1)}k</p>
              <p className="text-[11px] text-emerald-500">Spent</p>
            </div>
            <div className="w-px bg-emerald-100" />
            <div>
              <p className="text-xl font-bold text-emerald-900">{profile.favouriteAstrologers}</p>
              <p className="text-[11px] text-emerald-500">Favorites</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div>
        <div className="flex gap-1 bg-emerald-50 rounded-lg p-1">
          {['personal', 'preferences', 'privacy'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                activeTab === tab
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-emerald-600 hover:text-emerald-800'
              }`}
            >
              {tab === 'privacy' ? 'Privacy & Security' : tab === 'personal' ? 'Personal Info' : 'Preferences'}
            </button>
          ))}
        </div>

        {/* Personal Info */}
        {activeTab === 'personal' && (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-white p-5">
            <h3 className="font-semibold text-emerald-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-emerald-500 text-xs flex items-center gap-1"><Mail className="w-3 h-3" /> Email</Label>
                {isEditing ? (
                  <Input className="mt-1 border-emerald-200" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                ) : (
                  <p className="font-medium mt-1 text-emerald-900 text-sm">{profile.email}</p>
                )}
              </div>
              <div>
                <Label className="text-emerald-500 text-xs flex items-center gap-1"><Phone className="w-3 h-3" /> Phone</Label>
                {isEditing ? (
                  <Input className="mt-1 border-emerald-200" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
                ) : (
                  <p className="font-medium mt-1 text-emerald-900 text-sm">{profile.phone}</p>
                )}
              </div>
              <div>
                <Label className="text-emerald-500 text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> Date of Birth</Label>
                {isEditing ? (
                  <Input type="date" className="mt-1 border-emerald-200" value={profile.dob} onChange={e => setProfile(p => ({ ...p, dob: e.target.value }))} />
                ) : (
                  <p className="font-medium mt-1 text-emerald-900 text-sm">{new Date(profile.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                )}
              </div>
              <div>
                <Label className="text-emerald-500 text-xs">Gender</Label>
                {isEditing ? (
                  <select className="w-full mt-1 h-9 rounded-md border border-emerald-200 bg-white px-3 text-sm"
                    value={profile.gender} onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                ) : (
                  <p className="font-medium mt-1 text-emerald-900 text-sm">{profile.gender}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <Label className="text-emerald-500 text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> Address</Label>
                {isEditing ? (
                  <Input className="mt-1 border-emerald-200" value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} />
                ) : (
                  <p className="font-medium mt-1 text-emerald-900 text-sm">{profile.address}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Preferences */}
        {activeTab === 'preferences' && (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-white p-5 space-y-3">
            <h3 className="font-semibold text-emerald-900 mb-4">Preferences</h3>
            {[
              { title: 'Language', desc: 'Preferred communication language', value: 'English' },
              { title: 'Notification Sound', desc: 'Play sound for new notifications', value: 'On' },
              { title: 'Auto-deduct from Wallet', desc: 'Automatically pay from wallet balance', value: 'On' },
            ].map(pref => (
              <div key={pref.title} className="flex items-center justify-between p-3 rounded-lg border border-emerald-100">
                <div>
                  <p className="font-medium text-sm text-emerald-900">{pref.title}</p>
                  <p className="text-xs text-emerald-500">{pref.desc}</p>
                </div>
                <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{pref.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Privacy */}
        {activeTab === 'privacy' && (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-white p-5 space-y-3">
            <h3 className="font-semibold text-emerald-900 mb-4">Privacy & Security</h3>
            <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-100">
              <div>
                <p className="font-medium text-sm text-emerald-900">Two-Factor Authentication</p>
                <p className="text-xs text-emerald-500">Add extra security to your account</p>
              </div>
              <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700 text-xs h-8">Enable</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-100">
              <div>
                <p className="font-medium text-sm text-emerald-900">Profile Visibility</p>
                <p className="text-xs text-emerald-500">Control who can see your profile</p>
              </div>
              <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">Private</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-red-100">
              <div>
                <p className="font-medium text-sm text-red-700">Delete Account</p>
                <p className="text-xs text-red-400">Permanently remove your account and data</p>
              </div>
              <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white text-xs h-8">Delete</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
