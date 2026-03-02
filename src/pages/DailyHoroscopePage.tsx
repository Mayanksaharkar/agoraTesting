import { useState } from 'react';
import { Star, Sun, Moon, ArrowRight, Calendar, TrendingUp, Heart, Briefcase, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const zodiacSigns = [
  { sign: 'Aries', symbol: '♈', element: 'Fire', dates: 'Mar 21 - Apr 19', lucky: { number: 7, color: 'Red', day: 'Tuesday' } },
  { sign: 'Taurus', symbol: '♉', element: 'Earth', dates: 'Apr 20 - May 20', lucky: { number: 6, color: 'Green', day: 'Friday' } },
  { sign: 'Gemini', symbol: '♊', element: 'Air', dates: 'May 21 - Jun 20', lucky: { number: 5, color: 'Yellow', day: 'Wednesday' } },
  { sign: 'Cancer', symbol: '♋', element: 'Water', dates: 'Jun 21 - Jul 22', lucky: { number: 2, color: 'White', day: 'Monday' } },
  { sign: 'Leo', symbol: '♌', element: 'Fire', dates: 'Jul 23 - Aug 22', lucky: { number: 1, color: 'Gold', day: 'Sunday' } },
  { sign: 'Virgo', symbol: '♍', element: 'Earth', dates: 'Aug 23 - Sep 22', lucky: { number: 3, color: 'Green', day: 'Wednesday' } },
  { sign: 'Libra', symbol: '♎', element: 'Air', dates: 'Sep 23 - Oct 22', lucky: { number: 6, color: 'Pink', day: 'Friday' } },
  { sign: 'Scorpio', symbol: '♏', element: 'Water', dates: 'Oct 23 - Nov 21', lucky: { number: 9, color: 'Maroon', day: 'Tuesday' } },
  { sign: 'Sagittarius', symbol: '♐', element: 'Fire', dates: 'Nov 22 - Dec 21', lucky: { number: 3, color: 'Purple', day: 'Thursday' } },
  { sign: 'Capricorn', symbol: '♑', element: 'Earth', dates: 'Dec 22 - Jan 19', lucky: { number: 8, color: 'Brown', day: 'Saturday' } },
  { sign: 'Aquarius', symbol: '♒', element: 'Air', dates: 'Jan 20 - Feb 18', lucky: { number: 4, color: 'Blue', day: 'Saturday' } },
  { sign: 'Pisces', symbol: '♓', element: 'Water', dates: 'Feb 19 - Mar 20', lucky: { number: 7, color: 'Sea Green', day: 'Thursday' } },
];

const horoscopeData: Record<string, { daily: string; weekly: string; monthly: string; ratings: { love: number; career: number; health: number; finance: number } }> = {
  Aries: {
    daily: "Today brings exciting opportunities for growth. The stars align to favor bold decisions in your career. A financial surprise may come your way in the afternoon. Avoid conflicts with close ones — patience will serve you well. Evening is perfect for meditation and self-reflection. Your natural leadership qualities will shine, so don't hesitate to take charge of challenging situations.",
    weekly: "This week marks a turning point in your professional life. Monday through Wednesday favor important meetings. Thursday brings clarity in relationships. The weekend is ideal for spiritual practices and connecting with family. Financial planning done this week will bear fruit.",
    monthly: "January 2025 is a transformative month for Aries. Saturn's influence brings discipline to your financial habits. Jupiter's transit supports career aspirations. Mid-month brings romantic opportunities for singles. Focus on health and wellness routines. Property-related decisions are favorable after the 20th.",
    ratings: { love: 4, career: 5, health: 3, finance: 4 },
  },
};

// Generate default data for all signs
zodiacSigns.forEach(z => {
  if (!horoscopeData[z.sign]) {
    horoscopeData[z.sign] = {
      daily: `Today is a day of balance for ${z.sign}. The ${z.element} element energy brings clarity and focus. Financially stable day with minor positive developments. Relationships require nurturing — express your feelings openly. Health looks good, maintain your routine. Lucky time is between 2-4 PM.`,
      weekly: `This week favors ${z.sign} in matters of the heart. Professional growth is steady. Mid-week brings a pleasant surprise. Weekend is ideal for family time and spiritual practices.`,
      monthly: `This month brings transformation for ${z.sign}. Career prospects improve significantly. Financial planning bears fruit. Relationships deepen. Health needs attention mid-month.`,
      ratings: { love: Math.floor(Math.random() * 2) + 3, career: Math.floor(Math.random() * 2) + 3, health: Math.floor(Math.random() * 2) + 3, finance: Math.floor(Math.random() * 2) + 3 },
    };
  }
});

export default function DailyHoroscopePage() {
  const [selected, setSelected] = useState('Aries');
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const data = horoscopeData[selected];
  const sign = zodiacSigns.find(z => z.sign === selected)!;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Daily Horoscope</h1>
        <p className="text-muted-foreground text-sm">Discover what the stars have in store for you</p>
      </div>

      {/* Zodiac Selector */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2">
        {zodiacSigns.map(z => (
          <button key={z.sign}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
              selected === z.sign ? 'border-primary bg-primary/10 shadow-sm' : 'border-border hover:border-primary/30'
            }`}
            onClick={() => setSelected(z.sign)}>
            <span className="text-xl">{z.symbol}</span>
            <span className="text-[10px] font-medium">{z.sign}</span>
          </button>
        ))}
      </div>

      {/* Selected Sign Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-20 h-20 rounded-2xl gold-gradient flex items-center justify-center">
              <span className="text-4xl">{sign.symbol}</span>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold">{sign.sign}</h2>
              <p className="text-sm text-muted-foreground">{sign.dates} • {sign.element} Sign</p>
              <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                <Badge variant="outline">Lucky Number: {sign.lucky.number}</Badge>
                <Badge variant="outline">Lucky Color: {sign.lucky.color}</Badge>
                <Badge variant="outline">Lucky Day: {sign.lucky.day}</Badge>
              </div>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={`w-5 h-5 ${i <= 4 ? 'fill-yellow-500 text-yellow-500' : 'text-muted-foreground'}`} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Horoscope Text */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Your Horoscope</CardTitle>
                <div className="flex gap-1">
                  {(['daily', 'weekly', 'monthly'] as const).map(p => (
                    <Button key={p} variant={period === p ? 'default' : 'ghost'} size="sm"
                      onClick={() => setPeriod(p)} className="capitalize text-xs">{p}</Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-4">
                {period === 'daily' && <Sun className="w-5 h-5 text-yellow-500" />}
                {period === 'weekly' && <Calendar className="w-5 h-5 text-blue-500" />}
                {period === 'monthly' && <Moon className="w-5 h-5 text-purple-500" />}
                <span className="text-sm font-medium capitalize">{period} Prediction</span>
                <span className="text-xs text-muted-foreground">
                  {period === 'daily' ? '— Today, Jan 16, 2025' : period === 'weekly' ? '— Jan 13-19, 2025' : '— January 2025'}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{data[period]}</p>
            </CardContent>
          </Card>
        </div>

        {/* Ratings */}
        <div>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Today's Ratings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Love', icon: Heart, value: data.ratings.love, color: 'text-red-500' },
                { label: 'Career', icon: Briefcase, value: data.ratings.career, color: 'text-blue-500' },
                { label: 'Health', icon: TrendingUp, value: data.ratings.health, color: 'text-green-500' },
                { label: 'Finance', icon: DollarSign, value: data.ratings.finance, color: 'text-yellow-500' },
              ].map(item => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <item.icon className={`w-4 h-4 ${item.color}`} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className={`w-3 h-3 ${i <= item.value ? 'fill-yellow-500 text-yellow-500' : 'text-muted-foreground'}`} />
                      ))}
                    </div>
                  </div>
                  <Progress value={item.value * 20} className="h-1.5" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Compatibility */}
          <Card className="mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Best Compatibility</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {['Leo', 'Sagittarius', 'Gemini'].map((comp, i) => {
                  const compSign = zodiacSigns.find(z => z.sign === comp)!;
                  return (
                    <div key={comp} className="flex items-center gap-3 p-2 rounded-lg border border-border">
                      <span className="text-lg">{compSign.symbol}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{compSign.sign}</p>
                        <Progress value={[92, 85, 78][i]} className="h-1 mt-1" />
                      </div>
                      <span className="text-xs font-medium text-primary">{[92, 85, 78][i]}%</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
