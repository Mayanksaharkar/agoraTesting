import { useNavigate } from 'react-router-dom';
import { Star, Phone, Video, MessageCircle, Wallet, BookOpen, ShoppingBag, Calendar, TrendingUp, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const quickActions = [
  { icon: Phone, label: 'Call', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Video, label: 'Video', color: 'bg-blue-50 text-blue-600' },
  { icon: MessageCircle, label: 'Chat', color: 'bg-purple-50 text-purple-600' },
  { icon: Sparkles, label: 'AI Astro', color: 'bg-amber-50 text-amber-600' },
  { icon: BookOpen, label: 'Horoscope', color: 'bg-orange-50 text-orange-600' },
  { icon: ShoppingBag, label: 'Shop', color: 'bg-pink-50 text-pink-600' },
];

const onlineAstrologers = [
  { id: '1', name: 'Pandit Sharma', speciality: 'Vedic Astrology', rating: 4.9, rate: 25, avatar: 'PS', experience: '15 yrs', isOnline: true },
  { id: '2', name: 'Jyotishi Devi', speciality: 'Tarot Reading', rating: 4.8, rate: 20, avatar: 'JD', experience: '10 yrs', isOnline: true },
  { id: '3', name: 'Acharya Mishra', speciality: 'Numerology', rating: 4.7, rate: 30, avatar: 'AM', experience: '20 yrs', isOnline: true },
  { id: '4', name: 'Guru Patel', speciality: 'Palmistry', rating: 4.6, rate: 18, avatar: 'GP', experience: '8 yrs', isOnline: false },
];

const upcomingLiveSessions = [
  { id: 'ls1', title: 'Mercury Transit Effects 2025', astrologer: 'Pandit Sharma', time: 'Today, 7:00 PM', viewers: 128 },
  { id: 'ls2', title: 'Weekly Rashifal Discussion', astrologer: 'Jyotishi Devi', time: 'Tomorrow, 10:00 AM', viewers: 85 },
];

export default function UserHomePage() {
  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 p-5 md:p-6 text-white relative overflow-hidden">
        <div className="absolute right-4 top-4 opacity-15">
          <Sparkles className="w-20 h-20" />
        </div>
        <h1 className="text-xl md:text-2xl font-bold font-display">Welcome back, Rahul! ✨</h1>
        <p className="text-emerald-100 mt-1 text-sm">Your cosmic journey continues.</p>
        <div className="flex gap-3 mt-4 flex-wrap">
          <div className="bg-white/15 rounded-lg px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-emerald-100">Wallet Balance</p>
            <p className="text-lg font-bold">₹1,250</p>
          </div>
          <div className="bg-white/15 rounded-lg px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-emerald-100">Lucky Number</p>
            <p className="text-lg font-bold">7</p>
          </div>
          <div className="bg-white/15 rounded-lg px-4 py-2 backdrop-blur-sm">
            <p className="text-[11px] text-emerald-100">Zodiac</p>
            <p className="text-lg font-bold">♈ Aries</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-semibold text-emerald-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map(action => (
            <div key={action.label} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-emerald-100 bg-white hover:border-emerald-300 hover:shadow-sm cursor-pointer transition-all">
              <div className={`p-2.5 rounded-xl ${action.color}`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-emerald-800">{action.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Online Astrologers */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-emerald-900">Online Astrologers</h2>
            <button onClick={() => navigate('/user/astrologers')} className="text-sm text-emerald-600 hover:text-emerald-800 flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {onlineAstrologers.map(a => (
              <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl border border-emerald-100 bg-white hover:border-emerald-300 cursor-pointer transition-all"
                onClick={() => navigate(`/user/astrologer/${a.id}`)}>
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold text-sm">
                    {a.avatar}
                  </div>
                  {a.isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-emerald-900 truncate">{a.name}</p>
                  <p className="text-xs text-emerald-600">{a.speciality} • {a.experience}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium text-emerald-800">{a.rating}</span>
                    <span className="text-xs text-emerald-500">₹{a.rate}/min</span>
                  </div>
                </div>
                <Button size="sm" className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white h-8 w-8 p-0">
                  <Phone className="w-3.5 h-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Wallet Card */}
          <div className="rounded-xl border border-emerald-100 bg-white p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-emerald-600">
                <Wallet className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-emerald-900 text-sm">Wallet</span>
            </div>
            <p className="text-2xl font-bold text-emerald-900">₹1,250<span className="text-sm font-normal text-emerald-500">.00</span></p>
            <div className="w-full h-2 bg-emerald-100 rounded-full mt-2">
              <div className="h-2 bg-emerald-500 rounded-full" style={{ width: '62%' }} />
            </div>
            <p className="text-xs text-emerald-500 mt-1">₹750 spent this month</p>
            <Button className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-emerald-900 font-semibold h-9" onClick={() => navigate('/user/wallet')}>
              Recharge Wallet
            </Button>
          </div>

          {/* Horoscope Preview */}
          <div className="rounded-xl border border-emerald-100 bg-white p-4 cursor-pointer hover:border-emerald-300 transition-all" onClick={() => navigate('/user/horoscope')}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">♈</span>
              <div>
                <p className="font-semibold text-sm text-emerald-900">Aries - Today</p>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4].map(i => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                  <Star className="w-3 h-3 text-emerald-200" />
                </div>
              </div>
            </div>
            <p className="text-xs text-emerald-600 line-clamp-2">
              A positive day lies ahead! Financial gains are foreseen. Focus on career goals and avoid unnecessary conflicts...
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Live Sessions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-emerald-900">Upcoming Live Sessions</h2>
          <button onClick={() => navigate('/user/dashboard')} className="text-sm text-emerald-600 hover:text-emerald-800 flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {upcomingLiveSessions.map(session => (
            <div key={session.id} className="flex items-center gap-4 p-4 rounded-xl border border-emerald-100 bg-white hover:border-emerald-300 cursor-pointer transition-all"
              onClick={() => navigate(`/user/live/${session.id}`)}>
              <div className="p-3 rounded-xl bg-red-50">
                <Video className="w-5 h-5 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm text-emerald-900">{session.title}</p>
                <p className="text-xs text-emerald-600">by {session.astrologer}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-emerald-500">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {session.time}</span>
                  <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {session.viewers} interested</span>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">LIVE</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
