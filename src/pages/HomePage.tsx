import { useNavigate } from 'react-router-dom';
import {
  Sparkles, Star, Phone, MessageCircle, Video, ArrowRight,
  BookOpen, ShoppingBag, Sun, Users, Clock, Shield, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const featuredAstrologers = [
  { id: '1', name: 'Pandit Rajesh Sharma', speciality: 'Vedic Astrology', rating: 4.9, reviews: 2847, rate: 25, image: '', isOnline: true, experience: 15 },
  { id: '2', name: 'Dr. Priya Nair', speciality: 'Tarot Reading', rating: 4.8, reviews: 1923, rate: 30, image: '', isOnline: true, experience: 12 },
  { id: '3', name: 'Acharya Vikram Joshi', speciality: 'Numerology', rating: 4.7, reviews: 3156, rate: 20, image: '', isOnline: false, experience: 20 },
  { id: '4', name: 'Guru Lakshmi Devi', speciality: 'Palmistry', rating: 4.9, reviews: 1645, rate: 35, image: '', isOnline: true, experience: 18 },
];

const services = [
  { icon: <Phone className="w-8 h-8" />, title: 'Voice Call', desc: 'Talk to astrologers on call', color: 'from-blue-500/20 to-blue-600/10' },
  { icon: <Video className="w-8 h-8" />, title: 'Video Call', desc: 'Face-to-face consultations', color: 'from-purple-500/20 to-purple-600/10' },
  { icon: <MessageCircle className="w-8 h-8" />, title: 'Chat', desc: 'Text based consultation', color: 'from-green-500/20 to-green-600/10' },
  { icon: <Sun className="w-8 h-8" />, title: 'Free Services', desc: 'Free daily predictions', color: 'from-yellow-500/20 to-yellow-600/10' },
  { icon: <Sparkles className="w-8 h-8" />, title: 'Remedies', desc: 'Personalized spiritual remedies', color: 'from-pink-500/20 to-pink-600/10' },
  { icon: <ShoppingBag className="w-8 h-8" />, title: 'Astro Shop', desc: 'Gemstones, yantras & more', color: 'from-orange-500/20 to-orange-600/10' },
];

const zodiacSigns = ['♈ Aries', '♉ Taurus', '♊ Gemini', '♋ Cancer', '♌ Leo', '♍ Virgo', '♎ Libra', '♏ Scorpio', '♐ Sagittarius', '♑ Capricorn', '♒ Aquarius', '♓ Pisces'];

const stats = [
  { label: 'Astrologers', value: '500+' },
  { label: 'Consultations', value: '2M+' },
  { label: 'Happy Users', value: '10M+' },
  { label: 'Years Trust', value: '5+' },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display">Ek-Bhavishya</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => navigate('/user/home')} className="text-foreground font-medium">Home</button>
            <button onClick={() => navigate('/user/astrologers')} className="text-muted-foreground hover:text-foreground">Astrologers</button>
            <button onClick={() => navigate('/user/horoscope')} className="text-muted-foreground hover:text-foreground">Horoscope</button>
            <button onClick={() => navigate('/user/shop')} className="text-muted-foreground hover:text-foreground">Shop</button>
            <button onClick={() => navigate('/user/courses')} className="text-muted-foreground hover:text-foreground">Courses</button>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
            <Button onClick={() => navigate('/register')} className="gold-gradient text-primary-foreground">Sign Up Free</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 cosmic-gradient opacity-50" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-6">
            <Sparkles className="w-4 h-4" /> #1 Astrology Platform in India
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 leading-tight">
            Connect with Expert<br />
            <span className="text-primary">Astrologers</span> Instantly
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Get accurate predictions, personalized remedies, and spiritual guidance from India's top astrologers via call, chat, or video.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button size="lg" onClick={() => navigate('/register')} className="gold-gradient text-primary-foreground px-8">
              Get Started Free <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/user/astrologers')}>
              Talk to Astrologer
            </Button>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold font-display">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold font-display text-center mb-3">Our Services</h2>
          <p className="text-muted-foreground text-center mb-12">Everything you need for cosmic guidance</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {services.map(s => (
              <Card key={s.title} className="cursor-pointer hover:shadow-lg transition-shadow group" onClick={() => navigate('/user/astrologers')}>
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} mb-4 group-hover:scale-110 transition-transform`}>
                    {s.icon}
                  </div>
                  <h3 className="font-semibold mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Astrologers */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold font-display">Top Astrologers</h2>
              <p className="text-muted-foreground">Verified & trusted experts</p>
            </div>
            <Button variant="ghost" onClick={() => navigate('/user/astrologers')}>
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredAstrologers.map(a => (
              <Card key={a.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/user/astrologers')}>
                <CardContent className="p-0">
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold">
                      {a.name.charAt(0)}
                    </div>
                    {a.isOnline && <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-500 ring-2 ring-card" />}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm">{a.name}</h3>
                    <p className="text-xs text-muted-foreground">{a.speciality} • {a.experience}y exp</p>
                    <div className="flex items-center gap-1 mt-2 text-xs">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span className="font-medium">{a.rating}</span>
                      <span className="text-muted-foreground">({a.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-semibold">₹{a.rate}/min</span>
                      <Button size="sm" variant="outline" className="text-xs h-7">Consult</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Zodiac Bar */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-center mb-6">Free Services</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {zodiacSigns.map(z => (
              <button key={z} onClick={() => navigate('/user/horoscope')}
                className="px-4 py-2 rounded-full border border-border hover:bg-primary hover:text-primary-foreground transition-colors text-sm">
                {z}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Shield className="w-10 h-10 text-primary" />
            <h3 className="font-semibold">100% Privacy</h3>
            <p className="text-sm text-muted-foreground">Your conversations are completely confidential and secure</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Users className="w-10 h-10 text-primary" />
            <h3 className="font-semibold">Verified Astrologers</h3>
            <p className="text-sm text-muted-foreground">All astrologers go through rigorous verification process</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Clock className="w-10 h-10 text-primary" />
            <h3 className="font-semibold">24/7 Available</h3>
            <p className="text-sm text-muted-foreground">Connect anytime, anywhere with expert guidance</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-bold font-display">Ek-Bhavishya</span>
            </div>
            <p className="text-sm text-muted-foreground">India's most trusted astrology platform for personalized guidance.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Services</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="cursor-pointer hover:text-foreground">Talk to Astrologer</p>
              <p className="cursor-pointer hover:text-foreground">Chat with Astrologer</p>
              <p className="cursor-pointer hover:text-foreground">Live Sessions</p>
              <p className="cursor-pointer hover:text-foreground">Courses</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="cursor-pointer hover:text-foreground">Free Services</p>
              <p className="cursor-pointer hover:text-foreground">Kundali</p>
              <p className="cursor-pointer hover:text-foreground">Remedies</p>
              <p className="cursor-pointer hover:text-foreground">Astro Shop</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="cursor-pointer hover:text-foreground">About Us</p>
              <p className="cursor-pointer hover:text-foreground">Contact</p>
              <p className="cursor-pointer hover:text-foreground">Privacy Policy</p>
              <p className="cursor-pointer hover:text-foreground">Terms of Service</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2026 Ek-Bhavishya. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
