import { useState } from 'react';
import { Phone, Search, Eye, Clock, IndianRupee, AlertTriangle, MoreHorizontal, PhoneOff, Video, MessageSquare, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type CallStatus = 'Active' | 'Completed' | 'Reported' | 'Refunded' | 'Missed';
type CallType = 'Audio' | 'Video' | 'Chat';

interface DummyCall {
  id: string;
  userName: string;
  astrologerName: string;
  type: CallType;
  status: CallStatus;
  duration: string;
  amount: number;
  ratePerMin: number;
  rating: number | null;
  report: string | null;
  startedAt: string;
  endedAt: string;
}

const dummyCalls: DummyCall[] = [
  { id: 'CALL001', userName: 'Priya Mehta', astrologerName: 'Pandit Sharma', type: 'Audio', status: 'Active', duration: '12:34', amount: 0, ratePerMin: 25, rating: null, report: null, startedAt: '2026-02-28 14:22:00', endedAt: '-' },
  { id: 'CALL002', userName: 'Rajesh Kumar', astrologerName: 'Jyotishi Devi', type: 'Chat', status: 'Active', duration: '05:12', amount: 0, ratePerMin: 15, rating: null, report: null, startedAt: '2026-02-28 14:30:00', endedAt: '-' },
  { id: 'CALL003', userName: 'Vikram Singh', astrologerName: 'Astro Gupta', type: 'Video', status: 'Completed', duration: '45:00', amount: 1125, ratePerMin: 25, rating: 5, report: null, startedAt: '2026-02-28 10:00:00', endedAt: '2026-02-28 10:45:00' },
  { id: 'CALL004', userName: 'Anita Desai', astrologerName: 'Dr. Tiwari', type: 'Audio', status: 'Reported', duration: '08:15', amount: 165, ratePerMin: 20, rating: 1, report: 'Astrologer was rude and unprofessional. Ended call abruptly.', startedAt: '2026-02-28 09:10:00', endedAt: '2026-02-28 09:18:15' },
  { id: 'CALL005', userName: 'Sunita Rao', astrologerName: 'Pandit Sharma', type: 'Audio', status: 'Completed', duration: '32:00', amount: 800, ratePerMin: 25, rating: 5, report: null, startedAt: '2026-02-27 16:00:00', endedAt: '2026-02-27 16:32:00' },
  { id: 'CALL006', userName: 'Neha Agarwal', astrologerName: 'Rishi Kapoor', type: 'Chat', status: 'Completed', duration: '22:30', amount: 338, ratePerMin: 15, rating: 3, report: null, startedAt: '2026-02-27 14:00:00', endedAt: '2026-02-27 14:22:30' },
  { id: 'CALL007', userName: 'Amit Patel', astrologerName: 'Guru Bhandarkar', type: 'Audio', status: 'Reported', duration: '15:00', amount: 375, ratePerMin: 25, rating: 2, report: 'Astrologer tried to sell expensive gemstones and remedies during the call.', startedAt: '2026-02-27 11:00:00', endedAt: '2026-02-27 11:15:00' },
  { id: 'CALL008', userName: 'Kavita Joshi', astrologerName: 'Jyotishi Devi', type: 'Video', status: 'Refunded', duration: '03:00', amount: 0, ratePerMin: 20, rating: 1, report: 'Call disconnected multiple times due to poor network on astrologer side.', startedAt: '2026-02-26 18:00:00', endedAt: '2026-02-26 18:03:00' },
  { id: 'CALL009', userName: 'Deepak Verma', astrologerName: 'Astro Gupta', type: 'Audio', status: 'Missed', duration: '00:00', amount: 0, ratePerMin: 25, rating: null, report: null, startedAt: '2026-02-26 15:00:00', endedAt: '2026-02-26 15:00:00' },
  { id: 'CALL010', userName: 'Rita Sharma', astrologerName: 'Pandit Sharma', type: 'Chat', status: 'Completed', duration: '18:45', amount: 469, ratePerMin: 25, rating: 4, report: null, startedAt: '2026-02-26 12:00:00', endedAt: '2026-02-26 12:18:45' },
];

const statusColors: Record<CallStatus, string> = {
  Active: 'bg-green-500/10 text-green-600',
  Completed: 'bg-blue-500/10 text-blue-600',
  Reported: 'bg-red-500/10 text-red-600',
  Refunded: 'bg-amber-500/10 text-amber-600',
  Missed: 'bg-gray-500/10 text-gray-600',
};

const callTypeIcons: Record<CallType, JSX.Element> = {
  Audio: <Phone className="w-3.5 h-3.5" />,
  Video: <Video className="w-3.5 h-3.5" />,
  Chat: <MessageSquare className="w-3.5 h-3.5" />,
};

export default function AdminCallsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewCall, setViewCall] = useState<DummyCall | null>(null);

  const filteredList = dummyCalls.filter((c) => {
    const matchSearch = c.userName.toLowerCase().includes(search.toLowerCase()) || c.astrologerName.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && c.status.toLowerCase() === activeTab;
  });

  const activeCount = dummyCalls.filter((c) => c.status === 'Active').length;
  const reportedCount = dummyCalls.filter((c) => c.status === 'Reported').length;
  const totalRevenue = dummyCalls.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Call Management</h1>
          <p className="text-muted-foreground">Monitor calls and handle reported consultations</p>
        </div>
        <div className="flex gap-2">
          {activeCount > 0 && (
            <Badge className="bg-green-500/10 text-green-600 border-0">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse" />{activeCount} Active
            </Badge>
          )}
          {reportedCount > 0 && <Badge variant="destructive">{reportedCount} reported</Badge>}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Calls', value: dummyCalls.length, icon: <Phone className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Active Now', value: activeCount, icon: <Clock className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Reported', value: reportedCount, icon: <AlertTriangle className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Today Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: <IndianRupee className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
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
        <Input placeholder="Search calls by user, astrologer, or ID..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummyCalls.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({activeCount})</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="reported">Reported ({reportedCount})</TabsTrigger>
          <TabsTrigger value="refunded">Refunded</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Call ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Astrologer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredList.map((call) => (
                    <TableRow key={call.id}>
                      <TableCell className="font-mono text-xs">{call.id}</TableCell>
                      <TableCell className="font-medium text-sm">{call.userName}</TableCell>
                      <TableCell className="text-sm">{call.astrologerName}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-xs">
                          {callTypeIcons[call.type]}{call.type}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{call.duration}</TableCell>
                      <TableCell className="text-sm font-medium">{call.amount > 0 ? `₹${call.amount}` : '-'}</TableCell>
                      <TableCell>{call.rating !== null ? <span className="text-sm">{'★'.repeat(call.rating)}{'☆'.repeat(5 - call.rating)}</span> : <span className="text-muted-foreground text-xs">-</span>}</TableCell>
                      <TableCell><Badge className={`${statusColors[call.status]} border-0 text-[10px]`}>{call.status}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{call.startedAt.split(' ')[1]?.slice(0, 5)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setViewCall(call)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                            {call.status === 'Active' && (
                              <DropdownMenuItem className="text-destructive"><PhoneOff className="w-4 h-4 mr-2" />End Call</DropdownMenuItem>
                            )}
                            {call.status === 'Reported' && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-amber-600"><RefreshCw className="w-4 h-4 mr-2" />Issue Refund</DropdownMenuItem>
                                <DropdownMenuItem className="text-green-600"><Eye className="w-4 h-4 mr-2" />Dismiss Report</DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Call Detail Dialog */}
      <Dialog open={!!viewCall} onOpenChange={() => setViewCall(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Call Details</DialogTitle>
            <DialogDescription>{viewCall?.id}</DialogDescription>
          </DialogHeader>
          {viewCall && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewCall.status]} border-0`}>{viewCall.status}</Badge>
                <div className="flex items-center gap-1 text-sm">{callTypeIcons[viewCall.type]} {viewCall.type} Call</div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">User:</span> <span className="font-medium">{viewCall.userName}</span></div>
                <div><span className="text-muted-foreground">Astrologer:</span> <span className="font-medium">{viewCall.astrologerName}</span></div>
                <div><span className="text-muted-foreground">Duration:</span> <span className="font-medium">{viewCall.duration}</span></div>
                <div><span className="text-muted-foreground">Rate:</span> <span className="font-medium">₹{viewCall.ratePerMin}/min</span></div>
                <div><span className="text-muted-foreground">Amount:</span> <span className="font-medium">₹{viewCall.amount}</span></div>
                <div><span className="text-muted-foreground">Rating:</span> <span className="font-medium">{viewCall.rating ?? 'N/A'}</span></div>
                <div><span className="text-muted-foreground">Started:</span> <span className="font-medium">{viewCall.startedAt}</span></div>
                <div><span className="text-muted-foreground">Ended:</span> <span className="font-medium">{viewCall.endedAt}</span></div>
              </div>
              {viewCall.report && (
                <Card className="border-red-500/30 bg-red-500/5">
                  <CardHeader className="pb-2"><CardTitle className="text-sm text-red-600">Report Reason</CardTitle></CardHeader>
                  <CardContent className="text-sm">{viewCall.report}</CardContent>
                </Card>
              )}
              {viewCall.status === 'Reported' && (
                <DialogFooter>
                  <Button variant="outline"><RefreshCw className="w-4 h-4 mr-2" />Issue Refund</Button>
                  <Button variant="default">Dismiss Report</Button>
                </DialogFooter>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
