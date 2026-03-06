import { useNavigate } from 'react-router-dom';
import {
  Sparkles, Star, Phone, MessageCircle, Video, ArrowRight,
  BookOpen, ShoppingBag, Sun, Users, Clock, Shield, ChevronRight, Search, Bell, User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import UserFooter from '@/components/UserFooter';

const featuredAstrologers = [
  { id: '1', name: 'Pandit Rajesh Sharma', speciality: 'Vedic Astrology', rating: 4.9, reviews: 2847, rate: 25, isOnline: true, experience: 15 },
  { id: '2', name: 'Dr. Priya Nair', speciality: 'Tarot Reading', rating: 4.8, reviews: 1923, rate: 30, isOnline: true, experience: 12 },
  { id: '3', name: 'Acharya Vikram Joshi', speciality: 'Numerology', rating: 4.7, reviews: 3156, rate: 20, isOnline: false, experience: 20 },
  { id: '4', name: 'Guru Lakshmi Devi', speciality: 'Palmistry', rating: 4.9, reviews: 1645, rate: 35, isOnline: true, experience: 18 },
];

const services = [
  { icon: <Phone className="w-7 h-7" />, title: 'Voice Call', desc: 'Talk to astrologers on call', color: 'bg-emerald-50 text-emerald-600' },
  { icon: <Video className="w-7 h-7" />, title: 'Video Call', desc: 'Face-to-face consultations', color: 'bg-blue-50 text-blue-600' },
  { icon: <MessageCircle className="w-7 h-7" />, title: 'Chat', desc: 'Text based consultation', color: 'bg-purple-50 text-purple-600' },
  { icon: <Sun className="w-7 h-7" />, title: 'Free Services', desc: 'Free daily predictions', color: 'bg-yellow-50 text-yellow-600' },
  { icon: <Sparkles className="w-7 h-7" />, title: 'Remedies', desc: 'Personalized spiritual remedies', color: 'bg-pink-50 text-pink-600' },
  { icon: <ShoppingBag className="w-7 h-7" />, title: 'Astro Shop', desc: 'Gemstones, yantras & more', color: 'bg-orange-50 text-orange-600' },
];

const zodiacSigns = ['♈ Aries', '♉ Taurus', '♊ Gemini', '♋ Cancer', '♌ Leo', '♍ Virgo', '♎ Libra', '♏ Scorpio', '♐ Sagittarius', '♑ Capricorn', '♒ Aquarius', '♓ Pisces'];

const stats = [
  { label: 'Astrologers', value: '500+' },
  { label: 'Consultations', value: '2M+' },
  { label: 'Happy Users', value: '10M+' },
  { label: 'Years Trust', value: '5+' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-yellow-50/95 backdrop-blur-sm border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-lg font-bold font-display text-emerald-900">Ek Bhavishya</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => navigate('/user/home')} className="text-emerald-800 font-medium">Home</button>
            <button onClick={() => navigate('/user/astrologers')} className="text-emerald-600 hover:text-emerald-800">Astrologers</button>
            <button onClick={() => navigate('/user/horoscope')} className="text-emerald-600 hover:text-emerald-800">Horoscope</button>
            <button onClick={() => navigate('/user/shop')} className="text-emerald-600 hover:text-emerald-800">Shop</button>
            <button onClick={() => navigate('/user/courses')} className="text-emerald-600 hover:text-emerald-800">Courses</button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => navigate('/login')} className="text-emerald-700 hover:bg-emerald-50 text-sm">
              Login
            </Button>
            <Button onClick={() => navigate('/register')} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm h-9 px-4">
              Sign Up Free
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm mb-6">
            <Sparkles className="w-4 h-4" /> #1 Astrology Platform in India
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 leading-tight text-emerald-950">
            Connect with Expert<br />
            <span className="text-emerald-600">Astrologers</span> Instantly
          </h1>
          <p className="text-lg text-emerald-700/70 max-w-2xl mx-auto mb-8">
            Get accurate predictions, personalized remedies, and spiritual guidance from India's top astrologers via call, chat, or video.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button size="lg" onClick={() => navigate('/register')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 text-base">
              Get Started Free <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/user/astrologers')} className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 h-12 text-base">
              Talk to Astrologer <Phone className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-emerald-600">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="text-emerald-200 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-display text-emerald-950">Our Services</h2>
            <p className="text-emerald-600 mt-2">Everything you need for spiritual guidance</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {services.map(s => (
              <div key={s.title} className="p-5 rounded-xl border border-emerald-100 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group">
                <div className={`w-14 h-14 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  {s.icon}
                </div>
                <h3 className="font-semibold text-emerald-900">{s.title}</h3>
                <p className="text-sm text-emerald-600 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zodiac Signs */}
      <section className="py-12 px-4 bg-emerald-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-center text-emerald-950 mb-8">Daily Horoscope</h2>
          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin">
            {zodiacSigns.map(z => (
              <div key={z} className="shrink-0 w-24 py-4 rounded-xl bg-white border border-emerald-100 text-center cursor-pointer hover:border-emerald-400 hover:shadow-sm transition-all">
                <p className="text-2xl">{z.split(' ')[0]}</p>
                <p className="text-xs text-emerald-700 mt-1 font-medium">{z.split(' ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Astrologers */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold font-display text-emerald-950">Top Astrologers</h2>
              <p className="text-emerald-600 mt-1">Consult with our verified experts</p>
            </div>
            <Button variant="ghost" className="text-emerald-600 hover:text-emerald-800">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredAstrologers.map(a => (
              <div key={a.id} className="rounded-xl border border-emerald-100 p-4 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-lg">
                      {a.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    {a.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-emerald-900 truncate">{a.name}</h3>
                    <p className="text-xs text-emerald-600">{a.speciality}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-emerald-900">{a.rating}</span>
                    <span className="text-emerald-500 text-xs">({a.reviews})</span>
                  </div>
                  <span className="text-emerald-600 text-xs">{a.experience} yrs exp</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-900 font-semibold">₹{a.rate}/min</span>
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
                    <Phone className="w-3 h-3 mr-1" /> Consult
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4 bg-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-display text-emerald-950 mb-4">Why Trust Ek Bhavishya?</h2>
          <p className="text-emerald-600 mb-10">We're committed to providing authentic astrology services</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'Verified Astrologers', desc: 'All astrologers are verified and certified' },
              { icon: <Clock className="w-8 h-8" />, title: '24/7 Available', desc: 'Get guidance anytime, anywhere' },
              { icon: <Users className="w-8 h-8" />, title: '10M+ Happy Users', desc: 'Trusted by millions across India' },
            ].map(f => (
              <div key={f.title} className="p-6 rounded-xl bg-white border border-emerald-100">
                <div className="w-14 h-14 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-emerald-900 mb-2">{f.title}</h3>
                <p className="text-sm text-emerald-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-emerald-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Start Your Cosmic Journey Today</h2>
          <p className="text-emerald-200 mb-8">Join millions who have found clarity through astrology</p>
          <Button size="lg" onClick={() => navigate('/register')} className="bg-yellow-400 text-emerald-900 hover:bg-yellow-300 h-12 px-8 text-base font-semibold">
            Get Started Free <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      <UserFooter />
    </div>
  );
}
