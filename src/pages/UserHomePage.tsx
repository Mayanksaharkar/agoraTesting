import { useNavigate } from 'react-router-dom';
import { Star, Phone, Video, MessageCircle, Wallet, BookOpen, ShoppingBag, Calendar, TrendingUp, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

const quickActions = [
  { icon: Phone, label: 'Call Astrologer', path: '/user/astrologers', color: 'text-green-500' },
  { icon: Video, label: 'Video Call', path: '/user/astrologers', color: 'text-blue-500' },
  { icon: MessageCircle, label: 'Chat', path: '/user/chat', color: 'text-purple-500' },
  { icon: Sparkles, label: 'AI Astrologer', path: '/user/ai-astrologer', color: 'text-primary' },
  { icon: BookOpen, label: 'Free Services', path: '/user/horoscope', color: 'text-yellow-500' },
  { icon: Calendar, label: 'Kundali', path: '/user/kundali', color: 'text-orange-500' },
  { icon: ShoppingBag, label: 'Shop', path: '/user/shop', color: 'text-pink-500' },
];

const onlineAstrologers = [
  { id: '1', name: 'Pandit Sharma', speciality: 'Vedic Astrology', rating: 4.9, rate: 25, avatar: 'PS', experience: '15 yrs' },
  { id: '2', name: 'Jyotishi Devi', speciality: 'Tarot Reading', rating: 4.8, rate: 20, avatar: 'JD', experience: '10 yrs' },
  { id: '3', name: 'Acharya Mishra', speciality: 'Numerology', rating: 4.7, rate: 30, avatar: 'AM', experience: '20 yrs' },
  { id: '4', name: 'Guru Patel', speciality: 'Palmistry', rating: 4.6, rate: 18, avatar: 'GP', experience: '8 yrs' },
];

const recentActivity = [
  { type: 'call', text: 'Voice call with Pandit Sharma', time: '2 hours ago', duration: '25 min' },
  { type: 'course', text: 'Enrolled in "Vedic Astrology Basics"', time: '1 day ago', duration: '' },
  { type: 'remedy', text: 'Remedy booking confirmed', time: '2 days ago', duration: '' },
  { type: 'wallet', text: 'Added ₹500 to wallet', time: '3 days ago', duration: '' },
];

const upcomingLiveSessions = [
  { id: 'ls1', title: 'Mercury Transit Effects 2025', astrologer: 'Pandit Sharma', time: 'Today, 7:00 PM', viewers: 128 },
  { id: 'ls2', title: 'Weekly Rashifal Discussion', astrologer: 'Jyotishi Devi', time: 'Tomorrow, 10:00 AM', viewers: 85 },
];

export default function UserHomePage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="rounded-2xl gold-gradient p-6 text-primary-foreground relative overflow-hidden">
        <div className="absolute right-4 top-4 opacity-20">
          <Sparkles className="w-24 h-24" />
        </div>
        <h1 className="text-2xl font-bold font-display">Welcome back, Rahul! ✨</h1>
        <p className="text-primary-foreground/80 mt-1">Your cosmic journey continues. Here's what's happening today.</p>
        <div className="flex gap-4 mt-4">
          <div className="bg-primary-foreground/20 rounded-lg px-4 py-2">
            <p className="text-xs opacity-80">Wallet Balance</p>
            <p className="text-lg font-bold">₹1,250</p>
          </div>
          <div className="bg-primary-foreground/20 rounded-lg px-4 py-2">
            <p className="text-xs opacity-80">Today's Lucky Number</p>
            <p className="text-lg font-bold">7</p>
          </div>
          <div className="bg-primary-foreground/20 rounded-lg px-4 py-2">
            <p className="text-xs opacity-80">Zodiac</p>
            <p className="text-lg font-bold">♈ Aries</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {quickActions.map(action => (
            <Card key={action.label} className="cursor-pointer hover:border-primary/50 transition-colors group"
              onClick={() => navigate(action.path)}>
              <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
                <div className="p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors">
                  <action.icon className={`w-6 h-6 ${action.color}`} />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Online Astrologers */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg">Online Astrologers</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/user/astrologers')}>
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {onlineAstrologers.map(a => (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/50 cursor-pointer transition-colors"
                    onClick={() => navigate(`/user/astrologer/${a.id}`)}>
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">{a.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.speciality} • {a.experience}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs font-medium">{a.rating}</span>
                        <span className="text-xs text-muted-foreground">₹{a.rate}/min</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Card */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Wallet className="w-5 h-5 text-primary" /> Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-3xl font-bold">₹1,250<span className="text-sm font-normal text-muted-foreground ml-1">.00</span></div>
              <Progress value={62} className="h-2" />
              <p className="text-xs text-muted-foreground">₹750 spent this month</p>
              <Button className="w-full" onClick={() => navigate('/user/wallet')}>
                Add Money
              </Button>
            </CardContent>
          </Card>

          {/* Today's Horoscope Preview */}
          <Card className="cursor-pointer hover:border-primary/50 transition-colors" onClick={() => navigate('/user/horoscope')}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">♈</span>
                <div>
                  <p className="font-semibold text-sm">Aries - Today</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4].map(i => <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />)}
                    <Star className="w-3 h-3 text-muted-foreground" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">
                A positive day lies ahead! Financial gains are foreseen. Focus on career goals and avoid unnecessary conflicts...
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Upcoming Live Sessions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-lg">Upcoming Live Sessions</CardTitle>
          <Button variant="ghost" size="sm" onClick={() => navigate('/user/dashboard')}>
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {upcomingLiveSessions.map(session => (
              <div key={session.id} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 cursor-pointer transition-colors"
                onClick={() => navigate(`/user/live/${session.id}`)}>
                <div className="p-3 rounded-xl bg-red-500/10">
                  <Video className="w-6 h-6 text-red-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{session.title}</p>
                  <p className="text-xs text-muted-foreground">by {session.astrologer}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {session.time}</span>
                    <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {session.viewers} interested</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-red-500 border-red-500/30">LIVE</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className={`p-2 rounded-lg ${
                  item.type === 'call' ? 'bg-green-500/10' :
                  item.type === 'course' ? 'bg-blue-500/10' :
                  item.type === 'remedy' ? 'bg-purple-500/10' : 'bg-yellow-500/10'
                }`}>
                  {item.type === 'call' && <Phone className="w-4 h-4 text-green-500" />}
                  {item.type === 'course' && <BookOpen className="w-4 h-4 text-blue-500" />}
                  {item.type === 'remedy' && <Calendar className="w-4 h-4 text-purple-500" />}
                  {item.type === 'wallet' && <Wallet className="w-4 h-4 text-yellow-500" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.text}</p>
                  <p className="text-xs text-muted-foreground">{item.time} {item.duration && `• ${item.duration}`}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
