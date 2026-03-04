import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sun,
  Moon,
  Orbit,
  Star,
  Hand,
  HeartHandshake,
  Hash,
  Waves,
  ArrowLeft,
  User,
  Calendar,
  Clock3,
  MapPin,
  Lock,
  Sparkles,
  Heart,
  Briefcase,
  DollarSign,
  Activity,
  MessageCircle,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const tools = [
  { id: 'daily', title: 'Free Services', icon: Sun },
  { id: 'birth-chart', title: 'Birth Chart Analysis', icon: Moon },
  { id: 'transit', title: 'Transit Forecast', icon: Orbit },
  { id: 'synastry', title: 'Kundli Comparison', icon: Star },
  { id: 'palm', title: 'Palm Reading', icon: Hand },
  { id: 'couple', title: 'Couple Analysis', icon: HeartHandshake },
  { id: 'numerology', title: 'Numerology Reading', icon: Hash },
  { id: 'tarot', title: 'Tarot Card Reading', icon: Waves },
] as const;

type ViewState = 'grid' | 'form' | 'result';

export default function DailyHoroscopePage() {
  const navigate = useNavigate();
  const [view, setView] = useState<ViewState>('grid');
  const [selectedTool, setSelectedTool] = useState<(typeof tools)[number]>({
    id: 'daily',
    title: 'Free Services',
    icon: Sun,
  });

  const [form, setForm] = useState({
    fullName: 'Rahul Sharma',
    dateOfBirth: '',
    birthTime: '',
    birthPlace: '',
    brideName: '',
    brideDateOfBirth: '',
    brideBirthTime: '',
    brideBirthPlace: '',
    groomName: '',
    groomDateOfBirth: '',
    groomBirthTime: '',
    groomBirthPlace: '',
  });

  const zodiac = useMemo(() => {
    if (!form.dateOfBirth) return 'Aries';
    return 'Aries';
  }, [form.dateOfBirth]);

  const handleToolClick = (toolId: string) => {
    const tool = tools.find((item) => item.id === toolId);
    if (!tool) return;
    setSelectedTool(tool);
    setView('form');
  };

  const handleSubmit = () => {
    setView('result');
  };

  const handleBack = () => {
    if (view === 'form') {
      setView('grid');
      return;
    }
    if (view === 'result') {
      setView('form');
      return;
    }
    navigate('/user/home');
  };

  const isKundliComparison = selectedTool.id === 'synastry';

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background pb-8">
      <header className="h-16 border-b border-border px-4 flex items-center justify-between bg-background">
        <h1 className="text-2xl font-bold text-emerald-600">Ek Bhavishya</h1>
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-1 text-emerald-600 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </button>
      </header>

      {view === 'grid' && (
        <div className="p-4 space-y-4">
          <h2 className="text-4xl font-semibold text-foreground">Free Astrology Tools Grid</h2>
          <div className="grid grid-cols-2 gap-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => handleToolClick(tool.id)}
                  className="rounded-xl border border-emerald-100 bg-card p-4 min-h-[110px] text-left hover:border-emerald-300 transition-colors"
                >
                  <div className="flex flex-col gap-3">
                    <Icon className="w-5 h-5 text-foreground" />
                    <p className="text-xl font-semibold leading-snug">{tool.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {view === 'form' && (
        <div className="px-4 py-6 space-y-6 bg-gradient-to-b from-emerald-50 to-background min-h-[calc(100vh-4rem)]">
          <div className="text-center space-y-2">
            <h2 className="text-5xl font-semibold text-emerald-950">{selectedTool.title}</h2>
            <p className="text-muted-foreground">
              {isKundliComparison
                ? 'Enter bride and groom details for marriage compatibility check'
                : "Enter your details to get today's prediction"}
            </p>
            <div className="w-16 h-0.5 bg-emerald-500 mx-auto" />
          </div>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5 space-y-4">
              {isKundliComparison ? (
                <>
                  <div className="rounded-xl border border-emerald-100 p-3 space-y-3">
                    <p className="text-sm font-semibold text-emerald-800">Bride Details</p>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Bride Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.brideName}
                          onChange={(e) => setForm((prev) => ({ ...prev, brideName: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="Enter bride name"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Bride Date of Birth</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.brideDateOfBirth}
                          onChange={(e) => setForm((prev) => ({ ...prev, brideDateOfBirth: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="DD/MM/YYYY"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Bride Birth Time</label>
                      <div className="relative">
                        <Clock3 className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.brideBirthTime}
                          onChange={(e) => setForm((prev) => ({ ...prev, brideBirthTime: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="HH:MM AM/PM"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Bride Birth Place</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.brideBirthPlace}
                          onChange={(e) => setForm((prev) => ({ ...prev, brideBirthPlace: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="City, Country"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-100 p-3 space-y-3">
                    <p className="text-sm font-semibold text-emerald-800">Groom Details</p>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Groom Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.groomName}
                          onChange={(e) => setForm((prev) => ({ ...prev, groomName: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="Enter groom name"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Groom Date of Birth</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.groomDateOfBirth}
                          onChange={(e) => setForm((prev) => ({ ...prev, groomDateOfBirth: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="DD/MM/YYYY"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Groom Birth Time</label>
                      <div className="relative">
                        <Clock3 className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.groomBirthTime}
                          onChange={(e) => setForm((prev) => ({ ...prev, groomBirthTime: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="HH:MM AM/PM"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Groom Birth Place</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          value={form.groomBirthPlace}
                          onChange={(e) => setForm((prev) => ({ ...prev, groomBirthPlace: e.target.value }))}
                          className="pl-9 rounded-xl"
                          placeholder="City, Country"
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        value={form.fullName}
                        onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        className="pl-9 rounded-xl"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date of Birth</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        value={form.dateOfBirth}
                        onChange={(e) => setForm((prev) => ({ ...prev, dateOfBirth: e.target.value }))}
                        className="pl-9 rounded-xl"
                        placeholder="DD/MM/YYYY"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Birth Time</label>
                    <div className="relative">
                      <Clock3 className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        value={form.birthTime}
                        onChange={(e) => setForm((prev) => ({ ...prev, birthTime: e.target.value }))}
                        className="pl-9 rounded-xl"
                        placeholder="HH:MM AM/PM"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Birth Place</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        value={form.birthPlace}
                        onChange={(e) => setForm((prev) => ({ ...prev, birthPlace: e.target.value }))}
                        className="pl-9 rounded-xl"
                        placeholder="City, Country"
                      />
                    </div>
                  </div>
                </>
              )}

              <Button
                onClick={handleSubmit}
                className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-base font-semibold mt-4"
              >
                {isKundliComparison ? 'Check Kundli Match' : 'Get My Free Services'}
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Your information is secure and used only for horoscope calculation.</span>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground">
            New to astrology? <span className="text-emerald-600">Learn about your birth chart</span>
          </p>
        </div>
      )}

      {view === 'result' && (
        <div className="px-4 py-6 space-y-5 bg-gradient-to-b from-emerald-50 to-background">
          <Card className="bg-emerald-600 text-white rounded-2xl shadow-md">
            <CardContent className="p-6 text-center space-y-1">
              <h3 className="text-2xl font-semibold">
                {isKundliComparison
                  ? `${form.brideName || 'Bride'} ❤️ ${form.groomName || 'Groom'}`
                  : form.fullName || 'Rahul Sharma'}
              </h3>
              <p className="text-xl">{isKundliComparison ? 'Kundli Match Result' : `♈ ${zodiac}`}</p>
              <p className="text-white/90">Today, February 6, 2026</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-5">
              <div className="text-center space-y-2">
                <Sparkles className="w-6 h-6 text-emerald-600 mx-auto" />
                <h4 className="text-4xl font-semibold text-emerald-950">Your Horoscope for Today</h4>
              </div>

              <section className="space-y-1">
                <p className="font-semibold text-emerald-800">• Overall</p>
                <p className="text-muted-foreground">Today brings clarity and confidence. You may feel motivated to take important decisions. Avoid unnecessary arguments.</p>
              </section>

              <section className="space-y-1">
                <p className="font-semibold text-emerald-800 flex items-center gap-2"><Heart className="w-4 h-4" />Love</p>
                <p className="text-muted-foreground">A good day for honest communication with your partner.</p>
              </section>

              <section className="space-y-1">
                <p className="font-semibold text-emerald-800 flex items-center gap-2"><Briefcase className="w-4 h-4" />Career</p>
                <p className="text-muted-foreground">Your efforts will be noticed. Focus on completing pending tasks.</p>
              </section>

              <section className="space-y-1">
                <p className="font-semibold text-emerald-800 flex items-center gap-2"><DollarSign className="w-4 h-4" />Finance</p>
                <p className="text-muted-foreground">Financially stable day. Avoid impulsive spending.</p>
              </section>

              <section className="space-y-1">
                <p className="font-semibold text-emerald-800 flex items-center gap-2"><Activity className="w-4 h-4" />Health</p>
                <p className="text-muted-foreground">Maintain balance. Light exercise and rest are advised.</p>
              </section>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h4 className="text-center text-3xl font-semibold text-emerald-950 mb-5">🍀 Lucky Elements</h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-100 mx-auto mb-2 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-red-500" />
                  </div>
                  <p className="text-xs text-muted-foreground">Color</p>
                  <p className="font-semibold text-emerald-950">Red</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-100 mx-auto mb-2 flex items-center justify-center text-emerald-700 font-bold">9</div>
                  <p className="text-xs text-muted-foreground">Number</p>
                  <p className="font-semibold text-emerald-950">9</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-100 mx-auto mb-2 flex items-center justify-center text-emerald-700 font-bold">→</div>
                  <p className="text-xs text-muted-foreground">Direction</p>
                  <p className="font-semibold text-emerald-950">East</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-emerald-200 bg-emerald-50/60">
            <CardContent className="p-4 space-y-3">
              <Button className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat with Astrologer
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/user/ai-astrologer')}
                className="w-full h-11 rounded-xl border-emerald-600 text-emerald-700 hover:bg-emerald-50"
              >
                🤖 Ask Ek Bhavishya AI
              </Button>
            </CardContent>
          </Card>

          <footer className="mt-8 rounded-t-2xl bg-emerald-600 text-white p-6 space-y-3">
            <h5 className="text-xl font-semibold">Ek Bhavishya</h5>
            <p className="text-white/90 text-sm">Your trusted platform for astrological guidance and spiritual growth.</p>
            <div>
              <p className="font-semibold">Contact</p>
              <p className="text-sm text-white/90">support@ekbhavishya.com</p>
              <p className="text-sm text-white/90">+91 1800-ASTRO-123</p>
              <p className="text-sm text-white/90">Available 24/7</p>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
