import { useState } from 'react';
import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle, MessageSquare, FileText, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const bookings = [
  { id: 'BK001', user: 'Ravi Kumar', remedy: 'VIP E-Pooja', specialization: 'Ganesh Puja', amount: 1499, status: 'pending', date: '2026-03-02', time: '10:00 AM', notes: 'For career growth and new job opportunity', phone: '+91 9XXXX12345' },
  { id: 'BK002', user: 'Priya Mehta', remedy: 'Kundali Analysis', specialization: 'Full Birth Chart', amount: 999, status: 'accepted', date: '2026-03-01', time: '2:00 PM', notes: 'Need detailed career and marriage analysis', phone: '+91 8XXXX67890' },
  { id: 'BK003', user: 'Ankit Singh', remedy: 'Palmistry Reading', specialization: 'Career Line', amount: 699, status: 'completed', date: '2026-02-28', time: '11:00 AM', notes: 'Worried about career switch', phone: '+91 7XXXX34567' },
  { id: 'BK004', user: 'Neha Gupta', remedy: 'Name Correction', specialization: 'Numerology Based', amount: 799, status: 'pending', date: '2026-03-03', time: '4:00 PM', notes: 'Baby naming ceremony coming up', phone: '+91 9XXXX45678' },
  { id: 'BK005', user: 'Sanjay Patel', remedy: 'VIP E-Pooja', specialization: 'Navagraha Shanti', amount: 2499, status: 'rejected', date: '2026-02-27', time: '9:00 AM', notes: 'Want planetary peace puja', phone: '+91 8XXXX98765' },
  { id: 'BK006', user: 'Meera Joshi', remedy: 'Vastu Consultation', specialization: 'Home Vastu', amount: 1299, status: 'completed', date: '2026-02-25', time: '3:00 PM', notes: 'Recently moved to new house', phone: '+91 7XXXX56789' },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: <AlertCircle className="w-3 h-3" /> },
  accepted: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: <CheckCircle className="w-3 h-3" /> },
  completed: { color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: <CheckCircle className="w-3 h-3" /> },
  rejected: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: <XCircle className="w-3 h-3" /> },
};

export default function AstrologerBookingsPage() {
  const [tab, setTab] = useState('all');
  const [response, setResponse] = useState('');

  const filtered = tab === 'all' ? bookings : bookings.filter((b) => b.status === tab);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Remedy Bookings</h1>
            <p className="text-xs text-muted-foreground">Manage your remedy and service bookings</p>
          </div>
          <div className="flex gap-2">
            <Badge>{bookings.filter((b) => b.status === 'pending').length} Pending</Badge>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings', value: bookings.length, color: 'text-foreground' },
            { label: 'Pending', value: bookings.filter((b) => b.status === 'pending').length, color: 'text-yellow-400' },
            { label: 'Completed', value: bookings.filter((b) => b.status === 'completed').length, color: 'text-green-400' },
            { label: 'Revenue', value: `₹${bookings.filter((b) => b.status === 'completed').reduce((a, b) => a + b.amount, 0).toLocaleString()}`, color: 'text-foreground' },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All ({bookings.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({bookings.filter((b) => b.status === 'pending').length})</TabsTrigger>
            <TabsTrigger value="accepted">Accepted ({bookings.filter((b) => b.status === 'accepted').length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({bookings.filter((b) => b.status === 'completed').length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Bookings List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No bookings found</p>
            </div>
          ) : (
            filtered.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{booking.remedy}</h3>
                        <Badge variant="outline" className={statusConfig[booking.status].color}>
                          {statusConfig[booking.status].icon}
                          <span className="ml-1 capitalize">{booking.status}</span>
                        </Badge>
                        <span className="text-xs text-muted-foreground">#{booking.id}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{booking.user}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{booking.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{booking.time}</span>
                      </div>
                      <p className="text-sm mt-2">{booking.specialization}</p>
                      <p className="text-xs text-muted-foreground mt-1">"{booking.notes}"</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">₹{booking.amount.toLocaleString()}</p>
                      <div className="flex gap-2 mt-2">
                        {booking.status === 'pending' && (
                          <>
                            <Button size="sm" className="gold-gradient text-primary-foreground">Accept</Button>
                            <Button size="sm" variant="destructive">Reject</Button>
                          </>
                        )}
                        {booking.status === 'accepted' && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" className="gold-gradient text-primary-foreground">
                                <FileText className="w-3 h-3 mr-1" />Submit Response
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Submit Remedy Response</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-sm text-muted-foreground mb-1">Write your remedy response for {booking.user}</p>
                                  <Textarea placeholder="Enter detailed remedy instructions, suggestions, and guidance..." rows={6} value={response} onChange={(e) => setResponse(e.target.value)} />
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" className="flex-1">Attach File</Button>
                                  <Button className="flex-1 gold-gradient text-primary-foreground">Submit & Complete</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                        {booking.status === 'completed' && (
                          <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />View Response</Button>
                        )}
                      </div>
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
