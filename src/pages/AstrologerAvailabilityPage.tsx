import { useState } from 'react';
import { Clock, Calendar, Sun, Moon, ToggleLeft, ToggleRight, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

const initialSchedule: Record<string, { enabled: boolean; start: string; end: string }> = {
  Monday: { enabled: true, start: '09:00', end: '18:00' },
  Tuesday: { enabled: true, start: '09:00', end: '18:00' },
  Wednesday: { enabled: true, start: '09:00', end: '18:00' },
  Thursday: { enabled: true, start: '09:00', end: '18:00' },
  Friday: { enabled: true, start: '09:00', end: '17:00' },
  Saturday: { enabled: true, start: '10:00', end: '14:00' },
  Sunday: { enabled: false, start: '10:00', end: '14:00' },
};

export default function AstrologerAvailabilityPage() {
  const [status, setStatus] = useState<'online' | 'offline' | 'busy'>('online');
  const [schedule, setSchedule] = useState(initialSchedule);
  const [autoOffline, setAutoOffline] = useState(30);
  const [breakMode, setBreakMode] = useState(false);

  const toggleDay = (day: string) => {
    setSchedule((prev) => ({ ...prev, [day]: { ...prev[day], enabled: !prev[day].enabled } }));
  };

  const statusColors: Record<string, string> = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-yellow-500',
  };

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Availability</h1>
            <p className="text-xs text-muted-foreground">Manage your online schedule</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${statusColors[status]} animate-pulse`} />
            <span className="text-sm font-medium capitalize">{status}</span>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Current Status */}
        <Card>
          <CardHeader><CardTitle className="text-base">Current Status</CardTitle></CardHeader>
          <CardContent>
            <div className="flex gap-3">
              {(['online', 'offline', 'busy'] as const).map((s) => (
                <Button
                  key={s}
                  variant={status === s ? 'default' : 'outline'}
                  className={status === s ? 'gold-gradient text-primary-foreground' : ''}
                  onClick={() => setStatus(s)}
                >
                  <div className={`w-2 h-2 rounded-full mr-2 ${statusColors[s]}`} />
                  <span className="capitalize">{s}</span>
                </Button>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4 p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Break Mode (DND — auto-resume in 30 min)</span>
              </div>
              <Switch checked={breakMode} onCheckedChange={setBreakMode} />
            </div>
          </CardContent>
        </Card>

        {/* Weekly Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="w-5 h-5" /> Weekly Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {days.map((day) => (
              <div key={day} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                <Switch checked={schedule[day].enabled} onCheckedChange={() => toggleDay(day)} />
                <span className={`w-24 font-medium text-sm ${!schedule[day].enabled ? 'text-muted-foreground' : ''}`}>{day}</span>
                {schedule[day].enabled ? (
                  <div className="flex items-center gap-2">
                    <Select value={schedule[day].start} onValueChange={(v) => setSchedule((p) => ({ ...p, [day]: { ...p[day], start: v } }))}>
                      <SelectTrigger className="w-24 h-8"><SelectValue /></SelectTrigger>
                      <SelectContent>{timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                    </Select>
                    <span className="text-muted-foreground text-sm">to</span>
                    <Select value={schedule[day].end} onValueChange={(v) => setSchedule((p) => ({ ...p, [day]: { ...p[day], end: v } }))}>
                      <SelectTrigger className="w-24 h-8"><SelectValue /></SelectTrigger>
                      <SelectContent>{timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                    </Select>
                    <Badge variant="outline" className="text-xs ml-2">
                      {parseInt(schedule[day].end) - parseInt(schedule[day].start)}h
                    </Badge>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm italic">Day off</span>
                )}
              </div>
            ))}
            <div className="flex items-center justify-between pt-4">
              <div className="text-sm text-muted-foreground">
                Total weekly hours: <span className="font-medium text-foreground">
                  {days.reduce((acc, d) => acc + (schedule[d].enabled ? parseInt(schedule[d].end) - parseInt(schedule[d].start) : 0), 0)}h
                </span>
              </div>
              <Button className="gold-gradient text-primary-foreground">
                <Save className="w-4 h-4 mr-2" />Save Schedule
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Auto-Offline Settings */}
        <Card>
          <CardHeader><CardTitle className="text-base">Auto-Offline Settings</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Auto-offline after inactivity</p>
                <p className="text-xs text-muted-foreground">Automatically go offline if no calls for this duration</p>
              </div>
              <Select value={String(autoOffline)} onValueChange={(v) => setAutoOffline(Number(v))}>
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[15, 30, 45, 60, 90, 120].map((m) => <SelectItem key={m} value={String(m)}>{m} minutes</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Auto-online at schedule start</p>
                <p className="text-xs text-muted-foreground">Automatically go online when scheduled hours begin</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
