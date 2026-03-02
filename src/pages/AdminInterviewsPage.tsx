import { useState } from 'react';
import { UserCheck, Search, Calendar, Clock, Video, CheckCircle, XCircle, MoreHorizontal, Eye, Link as LinkIcon } from 'lucide-react';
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

type InterviewStatus = 'Scheduled' | 'Completed' | 'Approved' | 'Rejected' | 'No Show' | 'Pending';

interface DummyInterview {
  id: string;
  astrologerName: string;
  email: string;
  phone: string;
  specializations: string[];
  experience: string;
  status: InterviewStatus;
  scheduledAt: string;
  interviewer: string;
  meetLink: string;
  notes: string;
  appliedDate: string;
}

const dummyInterviews: DummyInterview[] = [
  { id: 'INT001', astrologerName: 'Acharya Ramesh', email: 'ramesh@email.com', phone: '+91-9876543210', specializations: ['Vedic', 'KP'], experience: '12 years', status: 'Scheduled', scheduledAt: '2026-03-02 10:00 AM', interviewer: 'Admin Priya', meetLink: 'https://meet.google.com/abc-defg-hij', notes: '', appliedDate: '2026-02-20' },
  { id: 'INT002', astrologerName: 'Jyotish Sunita', email: 'sunita@email.com', phone: '+91-9876543211', specializations: ['Tarot', 'Numerology'], experience: '5 years', status: 'Scheduled', scheduledAt: '2026-03-02 11:30 AM', interviewer: 'Admin Priya', meetLink: 'https://meet.google.com/klm-nopq-rst', notes: '', appliedDate: '2026-02-21' },
  { id: 'INT003', astrologerName: 'Pandit Vikas', email: 'vikas@email.com', phone: '+91-9876543212', specializations: ['Vedic', 'Vastu'], experience: '20 years', status: 'Completed', scheduledAt: '2026-02-28 02:00 PM', interviewer: 'Admin Raj', meetLink: '', notes: 'Very knowledgeable in Vastu shastra. Spoke clearly and confidently. Recommend approval.', appliedDate: '2026-02-15' },
  { id: 'INT004', astrologerName: 'Astrologer Meera', email: 'meera@email.com', phone: '+91-9876543213', specializations: ['Nadi', 'Palm Reading'], experience: '8 years', status: 'Approved', scheduledAt: '2026-02-27 10:00 AM', interviewer: 'Admin Priya', meetLink: '', notes: 'Excellent knowledge of Nadi astrology. Clear communication. Approved.', appliedDate: '2026-02-10' },
  { id: 'INT005', astrologerName: 'Guru Dev Prakash', email: 'devprakash@email.com', phone: '+91-9876543214', specializations: ['Vedic'], experience: '2 years', status: 'Rejected', scheduledAt: '2026-02-26 03:00 PM', interviewer: 'Admin Raj', meetLink: '', notes: 'Insufficient knowledge. Could not answer basic questions about planetary aspects.', appliedDate: '2026-02-05' },
  { id: 'INT006', astrologerName: 'Pandita Kavita', email: 'kavita@email.com', phone: '+91-9876543215', specializations: ['Tarot', 'Vedic', 'Reiki'], experience: '15 years', status: 'No Show', scheduledAt: '2026-02-25 11:00 AM', interviewer: 'Admin Priya', meetLink: '', notes: 'Did not join the call. Sent follow-up email.', appliedDate: '2026-02-01' },
  { id: 'INT007', astrologerName: 'Jyotish Mohan', email: 'mohan@email.com', phone: '+91-9876543216', specializations: ['KP', 'Horary'], experience: '10 years', status: 'Pending', scheduledAt: '-', interviewer: '-', meetLink: '', notes: '', appliedDate: '2026-02-27' },
  { id: 'INT008', astrologerName: 'Astro Lakshmi', email: 'lakshmi@email.com', phone: '+91-9876543217', specializations: ['Vedic', 'Gemology'], experience: '7 years', status: 'Pending', scheduledAt: '-', interviewer: '-', meetLink: '', notes: '', appliedDate: '2026-02-28' },
];

const statusColors: Record<InterviewStatus, string> = {
  Scheduled: 'bg-blue-500/10 text-blue-600',
  Completed: 'bg-amber-500/10 text-amber-600',
  Approved: 'bg-green-500/10 text-green-600',
  Rejected: 'bg-red-500/10 text-red-600',
  'No Show': 'bg-gray-500/10 text-gray-600',
  Pending: 'bg-purple-500/10 text-purple-600',
};

export default function AdminInterviewsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewInterview, setViewInterview] = useState<DummyInterview | null>(null);

  const filteredList = dummyInterviews.filter((i) => {
    const matchSearch = i.astrologerName.toLowerCase().includes(search.toLowerCase()) || i.email.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    if (activeTab === 'no show') return matchSearch && i.status === 'No Show';
    return matchSearch && i.status.toLowerCase() === activeTab;
  });

  const scheduledCount = dummyInterviews.filter((i) => i.status === 'Scheduled').length;
  const pendingCount = dummyInterviews.filter((i) => i.status === 'Pending').length;
  const approvedCount = dummyInterviews.filter((i) => i.status === 'Approved').length;

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Interview Management</h1>
          <p className="text-muted-foreground">Schedule and manage astrologer verification interviews</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-blue-500/10 text-blue-600 border-0">{scheduledCount} upcoming</Badge>
          <Badge className="bg-purple-500/10 text-purple-600 border-0">{pendingCount} to schedule</Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: dummyInterviews.length, icon: <UserCheck className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Pending', value: pendingCount, icon: <Clock className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
          { label: 'Scheduled', value: scheduledCount, icon: <Calendar className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Approved', value: approvedCount, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Rejected', value: dummyInterviews.filter((i) => i.status === 'Rejected').length, icon: <XCircle className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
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
        <Input placeholder="Search by name or email..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummyInterviews.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({scheduledCount})</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Astrologer</TableHead>
                    <TableHead>Specializations</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Interview</TableHead>
                    <TableHead>Interviewer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredList.map((interview) => (
                    <TableRow key={interview.id}>
                      <TableCell className="font-mono text-xs">{interview.id}</TableCell>
                      <TableCell>
                        <div>
                          <span className="font-medium text-sm">{interview.astrologerName}</span>
                          <p className="text-xs text-muted-foreground">{interview.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {interview.specializations.map((s) => (
                            <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{interview.experience}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{interview.appliedDate}</TableCell>
                      <TableCell className="text-xs">{interview.scheduledAt !== '-' ? interview.scheduledAt : <span className="text-muted-foreground">Not set</span>}</TableCell>
                      <TableCell className="text-sm">{interview.interviewer !== '-' ? interview.interviewer : '-'}</TableCell>
                      <TableCell><Badge className={`${statusColors[interview.status]} border-0 text-[10px]`}>{interview.status}</Badge></TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setViewInterview(interview)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                            {interview.meetLink && <DropdownMenuItem><LinkIcon className="w-4 h-4 mr-2" />Open Meet Link</DropdownMenuItem>}
                            <DropdownMenuSeparator />
                            {interview.status === 'Pending' && (
                              <DropdownMenuItem><Calendar className="w-4 h-4 mr-2" />Schedule Interview</DropdownMenuItem>
                            )}
                            {interview.status === 'Completed' && (
                              <>
                                <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive"><XCircle className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                              </>
                            )}
                            {interview.status === 'No Show' && (
                              <DropdownMenuItem><Calendar className="w-4 h-4 mr-2" />Reschedule</DropdownMenuItem>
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

      {/* Interview Detail Dialog */}
      <Dialog open={!!viewInterview} onOpenChange={() => setViewInterview(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Interview Details</DialogTitle>
            <DialogDescription>{viewInterview?.id}</DialogDescription>
          </DialogHeader>
          {viewInterview && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewInterview.status]} border-0`}>{viewInterview.status}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Name:</span> <span className="font-medium">{viewInterview.astrologerName}</span></div>
                <div><span className="text-muted-foreground">Email:</span> <span className="font-medium">{viewInterview.email}</span></div>
                <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium">{viewInterview.phone}</span></div>
                <div><span className="text-muted-foreground">Experience:</span> <span className="font-medium">{viewInterview.experience}</span></div>
                <div><span className="text-muted-foreground">Applied:</span> <span className="font-medium">{viewInterview.appliedDate}</span></div>
                <div><span className="text-muted-foreground">Interview:</span> <span className="font-medium">{viewInterview.scheduledAt}</span></div>
                <div><span className="text-muted-foreground">Interviewer:</span> <span className="font-medium">{viewInterview.interviewer}</span></div>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Specializations:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {viewInterview.specializations.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
                </div>
              </div>
              {viewInterview.notes && (
                <Card className="bg-muted/50">
                  <CardHeader className="pb-2"><CardTitle className="text-sm">Interview Notes</CardTitle></CardHeader>
                  <CardContent className="text-sm">{viewInterview.notes}</CardContent>
                </Card>
              )}
              {viewInterview.meetLink && (
                <Button variant="outline" className="w-full"><Video className="w-4 h-4 mr-2" />Join Meeting</Button>
              )}
              {viewInterview.status === 'Completed' && (
                <DialogFooter>
                  <Button className="flex-1"><CheckCircle className="w-4 h-4 mr-2" />Approve</Button>
                  <Button className="flex-1" variant="destructive"><XCircle className="w-4 h-4 mr-2" />Reject</Button>
                </DialogFooter>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
