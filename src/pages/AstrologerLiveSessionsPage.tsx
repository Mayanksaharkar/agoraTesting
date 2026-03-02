import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Calendar, Users, Plus, Eye, Clock, Trash2, Play, Pause, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const sessions = [
  { id: 'LS001', title: 'Vedic Astrology Q&A', topic: 'Vedic', status: 'scheduled', scheduledTime: '2026-03-02 10:00', viewers: 0, likes: 0, description: 'Weekly Q&A session on Vedic astrology fundamentals' },
  { id: 'LS002', title: 'Mars Transit Effects 2026', topic: 'Horoscope', status: 'scheduled', scheduledTime: '2026-03-03 15:00', viewers: 0, likes: 0, description: 'Discussion on Mars transit impact for all zodiac signs' },
  { id: 'LS003', title: 'Career Guidance Live', topic: 'Career', status: 'ended', scheduledTime: '2026-02-28 14:00', viewers: 156, likes: 42, description: 'Live career predictions and Q&A' },
  { id: 'LS004', title: 'Love & Relationships Special', topic: 'Relationship', status: 'ended', scheduledTime: '2026-02-27 18:00', viewers: 234, likes: 78, description: 'Valentine month special on love compatibility' },
  { id: 'LS005', title: 'Numerology Basics', topic: 'Numerology', status: 'ended', scheduledTime: '2026-02-25 11:00', viewers: 89, likes: 22, description: 'Introduction to numerology for beginners' },
  { id: 'LS006', title: 'Kundali Reading Demo', topic: 'Vedic', status: 'cancelled', scheduledTime: '2026-02-26 16:00', viewers: 0, likes: 0, description: 'Live demo of kundali interpretation' },
];

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  live: 'bg-green-500/20 text-green-400 border-green-500/30',
  ended: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const topics = ['General', 'Vedic', 'Tarot', 'Numerology', 'Palmistry', 'Vastu', 'Horoscope', 'Relationship', 'Career', 'Health'];

export default function AstrologerLiveSessionsPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('all');

  const filtered = tab === 'all' ? sessions : sessions.filter((s) => s.status === tab);

  const stats = {
    total: sessions.length,
    scheduled: sessions.filter((s) => s.status === 'scheduled').length,
    totalViewers: sessions.reduce((a, s) => a + s.viewers, 0),
    totalLikes: sessions.reduce((a, s) => a + s.likes, 0),
  };

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Live Sessions</h1>
            <p className="text-xs text-muted-foreground">Manage your live streaming sessions</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gold-gradient text-primary-foreground"><Plus className="w-4 h-4 mr-2" />Schedule Session</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Schedule New Live Session</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <Input placeholder="Enter session title" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Session description..." className="mt-1" rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium">Topic</label>
                    <Select>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select topic" /></SelectTrigger>
                      <SelectContent>{topics.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date & Time</label>
                    <Input type="datetime-local" className="mt-1" />
                  </div>
                </div>
                <Button className="w-full gold-gradient text-primary-foreground">Schedule Session</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Sessions', value: stats.total, icon: <Video className="w-5 h-5" /> },
            { label: 'Upcoming', value: stats.scheduled, icon: <Calendar className="w-5 h-5" /> },
            { label: 'Total Viewers', value: stats.totalViewers, icon: <Users className="w-5 h-5" /> },
            { label: 'Total Likes', value: stats.totalLikes, icon: <Star className="w-5 h-5" /> },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground">{stat.icon}</div>
                <div>
                  <p className="text-xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="ended">Ended</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Sessions List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Video className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No sessions found</p>
            </div>
          ) : (
            filtered.map((session) => (
              <Card key={session.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold">{session.title}</h3>
                        <Badge variant="outline" className={statusColors[session.status]}>{session.status}</Badge>
                        <Badge variant="secondary" className="text-xs">{session.topic}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{session.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{session.scheduledTime}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{session.viewers} viewers</span>
                        <span className="flex items-center gap-1"><Star className="w-3 h-3" />{session.likes} likes</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {session.status === 'scheduled' && (
                        <>
                          <Button size="sm" className="gold-gradient text-primary-foreground">
                            <Play className="w-3 h-3 mr-1" />Go Live
                          </Button>
                          <Button size="sm" variant="destructive"><Trash2 className="w-3 h-3" /></Button>
                        </>
                      )}
                      {session.status === 'ended' && (
                        <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />Analytics</Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
