import { useState } from 'react';
import { Radio, Search, Eye, Users, Clock, Video, MoreHorizontal, StopCircle, Ban } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type SessionStatus = 'Live' | 'Scheduled' | 'Ended' | 'Cancelled';

interface DummySession {
  id: string;
  title: string;
  astrologerName: string;
  topic: string;
  status: SessionStatus;
  viewers: number;
  maxViewers: number;
  duration: string;
  scheduledAt: string;
  startedAt: string;
  course: string | null;
  isFree: boolean;
}

const dummySessions: DummySession[] = [
  { id: 'LS001', title: 'Saturn Transit Predictions 2026', astrologerName: 'Pandit Sharma', topic: 'Transits', status: 'Live', viewers: 234, maxViewers: 500, duration: '45:12', scheduledAt: '2026-02-28 14:00', startedAt: '2026-02-28 14:02', course: null, isFree: true },
  { id: 'LS002', title: 'Nadi Astrology Masterclass - Part 3', astrologerName: 'Dr. Tiwari', topic: 'Education', status: 'Live', viewers: 156, maxViewers: 200, duration: '28:30', scheduledAt: '2026-02-28 14:30', startedAt: '2026-02-28 14:31', course: 'Advanced Nadi Techniques', isFree: false },
  { id: 'LS003', title: 'Weekly Rashifal: March 1-7', astrologerName: 'Jyotishi Devi', topic: 'Horoscope', status: 'Scheduled', viewers: 0, maxViewers: 1000, duration: '-', scheduledAt: '2026-03-01 10:00', startedAt: '-', course: null, isFree: true },
  { id: 'LS004', title: 'Gemstone Selection Workshop', astrologerName: 'Rishi Kapoor', topic: 'Remedies', status: 'Scheduled', viewers: 0, maxViewers: 300, duration: '-', scheduledAt: '2026-03-02 15:00', startedAt: '-', course: 'Gemology Basics', isFree: false },
  { id: 'LS005', title: 'Valentine\'s Day Special: Love & Astrology', astrologerName: 'Astro Gupta', topic: 'Relationships', status: 'Ended', viewers: 0, maxViewers: 500, duration: '62:00', scheduledAt: '2026-02-14 18:00', startedAt: '2026-02-14 18:05', course: null, isFree: true },
  { id: 'LS006', title: 'Career Predictions Q&A', astrologerName: 'Guru Bhandarkar', topic: 'Career', status: 'Ended', viewers: 0, maxViewers: 500, duration: '55:30', scheduledAt: '2026-02-25 11:00', startedAt: '2026-02-25 11:02', course: null, isFree: true },
  { id: 'LS007', title: 'KP Astrology Fundamentals - Lesson 5', astrologerName: 'Pandit Sharma', topic: 'Education', status: 'Cancelled', viewers: 0, maxViewers: 200, duration: '-', scheduledAt: '2026-02-26 16:00', startedAt: '-', course: 'KP Astrology Course', isFree: false },
];

const statusColors: Record<SessionStatus, string> = {
  Live: 'bg-red-500/10 text-red-600',
  Scheduled: 'bg-blue-500/10 text-blue-600',
  Ended: 'bg-gray-500/10 text-gray-600',
  Cancelled: 'bg-amber-500/10 text-amber-600',
};

export default function AdminLiveSessionsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewSession, setViewSession] = useState<DummySession | null>(null);

  const filteredList = dummySessions.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.astrologerName.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && s.status.toLowerCase() === activeTab;
  });

  const liveCount = dummySessions.filter((s) => s.status === 'Live').length;
  const scheduledCount = dummySessions.filter((s) => s.status === 'Scheduled').length;
  const totalViewers = dummySessions.filter((s) => s.status === 'Live').reduce((a, s) => a + s.viewers, 0);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Live Sessions</h1>
          <p className="text-muted-foreground">Monitor live sessions and scheduled broadcasts</p>
        </div>
        {liveCount > 0 && (
          <Badge className="bg-red-500/10 text-red-600 border-0">
            <span className="w-2 h-2 rounded-full bg-red-500 mr-1.5 animate-pulse" />{liveCount} Live Now
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Sessions', value: dummySessions.length, icon: <Radio className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Live Now', value: liveCount, icon: <Video className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Scheduled', value: scheduledCount, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Live Viewers', value: totalViewers, icon: <Users className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search sessions..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummySessions.length})</TabsTrigger>
          <TabsTrigger value="live">Live ({liveCount})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({scheduledCount})</TabsTrigger>
          <TabsTrigger value="ended">Ended</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredList.map((session) => (
            <Card key={session.id} className={`border-border/50 ${session.status === 'Live' ? 'border-red-500/30' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${session.status === 'Live' ? 'bg-red-500/10' : 'bg-muted'}`}>
                    {session.status === 'Live' ? <Radio className="w-5 h-5 text-red-500 animate-pulse" /> : <Video className="w-5 h-5 text-muted-foreground" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`${statusColors[session.status]} border-0 text-[10px]`}>{session.status}</Badge>
                      <Badge variant="outline" className="text-[10px]">{session.topic}</Badge>
                      {session.course && <Badge variant="secondary" className="text-[10px]">Course: {session.course}</Badge>}
                      {session.isFree ? <Badge className="bg-green-500/10 text-green-600 border-0 text-[10px]">Free</Badge> : <Badge className="bg-purple-500/10 text-purple-600 border-0 text-[10px]">Paid</Badge>}
                    </div>
                    <h3 className="font-semibold text-sm">{session.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>By {session.astrologerName}</span>
                      <span>{session.status === 'Live' ? `Started: ${session.startedAt.split(' ')[1]}` : `Scheduled: ${session.scheduledAt}`}</span>
                      {session.status === 'Live' && (
                        <>
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{session.viewers}/{session.maxViewers}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{session.duration}</span>
                        </>
                      )}
                      {session.status === 'Ended' && <span>Duration: {session.duration}</span>}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setViewSession(session)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                      {session.status === 'Live' && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive"><StopCircle className="w-4 h-4 mr-2" />End Session</DropdownMenuItem>
                        </>
                      )}
                      {session.status === 'Scheduled' && (
                        <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Cancel Session</DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Session Detail Dialog */}
      <Dialog open={!!viewSession} onOpenChange={() => setViewSession(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewSession?.title}</DialogTitle>
            <DialogDescription>{viewSession?.id}</DialogDescription>
          </DialogHeader>
          {viewSession && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewSession.status]} border-0`}>{viewSession.status}</Badge>
                {viewSession.isFree ? <Badge className="bg-green-500/10 text-green-600 border-0">Free</Badge> : <Badge className="bg-purple-500/10 text-purple-600 border-0">Paid</Badge>}
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Astrologer:</span> <span className="font-medium">{viewSession.astrologerName}</span></div>
                <div><span className="text-muted-foreground">Topic:</span> <span className="font-medium">{viewSession.topic}</span></div>
                <div><span className="text-muted-foreground">Scheduled:</span> <span className="font-medium">{viewSession.scheduledAt}</span></div>
                <div><span className="text-muted-foreground">Started:</span> <span className="font-medium">{viewSession.startedAt}</span></div>
                <div><span className="text-muted-foreground">Duration:</span> <span className="font-medium">{viewSession.duration}</span></div>
                <div><span className="text-muted-foreground">Max Viewers:</span> <span className="font-medium">{viewSession.maxViewers}</span></div>
                {viewSession.course && <div className="col-span-2"><span className="text-muted-foreground">Course:</span> <span className="font-medium">{viewSession.course}</span></div>}
              </div>
              {viewSession.status === 'Live' && (
                <>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Viewer Capacity</p>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${(viewSession.viewers / viewSession.maxViewers) * 100}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{viewSession.viewers}/{viewSession.maxViewers} viewers</p>
                  </div>
                  <DialogFooter>
                    <Button variant="destructive"><StopCircle className="w-4 h-4 mr-2" />End Session</Button>
                  </DialogFooter>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
