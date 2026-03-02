import { useState } from 'react';
import { IndianRupee, Clock, TrendingUp, AlertCircle, Save, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';

const currentPricing = {
  audioCallRate: 25,
  videoCallRate: 40,
  chatRate: 15,
  lastUpdated: '2025-12-15',
  nextChangeAllowed: '2026-03-15',
  daysUntilChange: 14,
};

const platformMinimums = {
  audioCallRate: 10,
  videoCallRate: 15,
  chatRate: 5,
};

const platformAverages = {
  audioCallRate: 30,
  videoCallRate: 50,
  chatRate: 20,
};

export default function AstrologerPricingPage() {
  const [audio, setAudio] = useState(currentPricing.audioCallRate);
  const [video, setVideo] = useState(currentPricing.videoCallRate);
  const [chat, setChat] = useState(currentPricing.chatRate);
  const [acceptAudio, setAcceptAudio] = useState(true);
  const [acceptVideo, setAcceptVideo] = useState(true);
  const [acceptChat, setAcceptChat] = useState(true);

  const canChange = currentPricing.daysUntilChange <= 0;

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Pricing Settings</h1>
            <p className="text-xs text-muted-foreground">Set your consultation rates</p>
          </div>
          <Badge variant={canChange ? 'default' : 'secondary'}>
            {canChange ? 'Changes allowed' : `${currentPricing.daysUntilChange} days until next change`}
          </Badge>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Cooldown Warning */}
        {!canChange && (
          <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
            <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium">90-Day Pricing Cooldown Active</p>
              <p className="text-xs text-muted-foreground mt-1">
                Last changed on {new Date(currentPricing.lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
                Next change allowed on {new Date(currentPricing.nextChangeAllowed).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
              </p>
              <Progress value={((90 - currentPricing.daysUntilChange) / 90) * 100} className="h-1.5 mt-2 max-w-xs" />
            </div>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: 'Audio Call', rate: audio, setRate: setAudio, min: platformMinimums.audioCallRate, avg: platformAverages.audioCallRate, accept: acceptAudio, setAccept: setAcceptAudio, icon: '📞', color: 'blue' },
            { label: 'Video Call', rate: video, setRate: setVideo, min: platformMinimums.videoCallRate, avg: platformAverages.videoCallRate, accept: acceptVideo, setAccept: setAcceptVideo, icon: '📹', color: 'purple' },
            { label: 'Chat', rate: chat, setRate: setChat, min: platformMinimums.chatRate, avg: platformAverages.chatRate, accept: acceptChat, setAccept: setAcceptChat, icon: '💬', color: 'green' },
          ].map((item) => (
            <Card key={item.label}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="text-xl">{item.icon}</span>
                    {item.label}
                  </CardTitle>
                  <Switch checked={item.accept} onCheckedChange={item.setAccept} disabled={!canChange} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground">Rate per minute (₹)</label>
                  <div className="flex items-center gap-2 mt-1">
                    <IndianRupee className="w-4 h-4 text-muted-foreground" />
                    <Input
                      type="number"
                      value={item.rate}
                      onChange={(e) => item.setRate(Number(e.target.value))}
                      disabled={!canChange || !item.accept}
                      className="text-lg font-bold"
                    />
                    <span className="text-sm text-muted-foreground">/min</span>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Platform minimum</span>
                    <span>₹{item.min}/min</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Platform average</span>
                    <span>₹{item.avg}/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Your rate vs avg</span>
                    <Badge variant={item.rate >= item.avg ? 'default' : 'secondary'} className="text-[10px]">
                      {item.rate >= item.avg ? 'Above average' : 'Below average'}
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">Estimated earnings (8h/day)</p>
                  <p className="text-lg font-bold text-foreground">
                    ₹{(item.rate * 60 * 8 * 0.7).toLocaleString()}<span className="text-xs text-muted-foreground font-normal">/day (70% commission)</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Earnings Estimate */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><TrendingUp className="w-5 h-5" /> Revenue Calculator</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Daily (8h)', value: ((audio * 3 + video * 2 + chat * 3) * 60 * 0.7).toLocaleString() },
                { label: 'Weekly', value: ((audio * 3 + video * 2 + chat * 3) * 60 * 0.7 * 6).toLocaleString() },
                { label: 'Monthly', value: ((audio * 3 + video * 2 + chat * 3) * 60 * 0.7 * 25).toLocaleString() },
                { label: 'Commission Rate', value: '70%' },
              ].map((est) => (
                <div key={est.label} className="text-center p-4 bg-secondary/50 rounded-lg">
                  <p className="text-2xl font-bold">{est.label === 'Commission Rate' ? est.value : `₹${est.value}`}</p>
                  <p className="text-xs text-muted-foreground mt-1">{est.label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
              <Info className="w-3 h-3" /> Estimates assume mixed consultation types. Actual earnings depend on call volume and duration.
            </p>
          </CardContent>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button className="gold-gradient text-primary-foreground" disabled={!canChange}>
            <Save className="w-4 h-4 mr-2" />
            {canChange ? 'Save Pricing' : `Changes locked for ${currentPricing.daysUntilChange} more days`}
          </Button>
        </div>
      </main>
    </div>
  );
}
