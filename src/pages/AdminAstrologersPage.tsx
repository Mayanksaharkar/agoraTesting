import { useState } from 'react';
import {
  Star, Search, MoreHorizontal, Eye, Ban, CheckCircle, Download,
  ArrowUpDown, Phone, IndianRupee, Clock, Shield, FileCheck, Calendar,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

type AstroStatus = 'Approved' | 'Pending' | 'Suspended' | 'Rejected';

interface DummyAstrologer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: AstroStatus;
  verificationStatus: string;
  specializations: string[];
  rating: number;
  totalCalls: number;
  totalEarnings: number;
  walletBalance: number;
  isOnline: boolean;
  registeredAt: string;
  avatar: string;
  experience: string;
  pricePerMin: number;
}

const dummyAstrologers: DummyAstrologer[] = [
  { id: 'AST001', name: 'Pandit Sharma', email: 'sharma@astro.com', phone: '+91 98765 00001', status: 'Approved', verificationStatus: 'Verified', specializations: ['Vedic', 'Numerology'], rating: 4.9, totalCalls: 856, totalEarnings: 345000, walletBalance: 24500, isOnline: true, registeredAt: '2025-03-15', avatar: 'PS', experience: '15 years', pricePerMin: 25 },
  { id: 'AST002', name: 'Jyotishi Devi', email: 'devi@astro.com', phone: '+91 98765 00002', status: 'Approved', verificationStatus: 'Verified', specializations: ['Tarot', 'Palmistry'], rating: 4.8, totalCalls: 742, totalEarnings: 298000, walletBalance: 32000, isOnline: true, registeredAt: '2025-04-20', avatar: 'JD', experience: '12 years', pricePerMin: 22 },
  { id: 'AST003', name: 'Astro Gupta', email: 'gupta@astro.com', phone: '+91 98765 00003', status: 'Approved', verificationStatus: 'Verified', specializations: ['Vedic', 'Vastu'], rating: 4.8, totalCalls: 698, totalEarnings: 275000, walletBalance: 18000, isOnline: false, registeredAt: '2025-05-10', avatar: 'AG', experience: '10 years', pricePerMin: 20 },
  { id: 'AST004', name: 'Ravi Shankar', email: 'ravi.s@astro.com', phone: '+91 98765 00004', status: 'Pending', verificationStatus: 'Under Review', specializations: ['Vedic', 'KP'], rating: 0, totalCalls: 0, totalEarnings: 0, walletBalance: 0, isOnline: false, registeredAt: '2026-02-25', avatar: 'RS', experience: '8 years', pricePerMin: 15 },
  { id: 'AST005', name: 'Dr. Tiwari', email: 'tiwari@astro.com', phone: '+91 98765 00005', status: 'Approved', verificationStatus: 'Verified', specializations: ['Numerology', 'Face Reading'], rating: 4.7, totalCalls: 621, totalEarnings: 250000, walletBalance: 15000, isOnline: false, registeredAt: '2025-06-08', avatar: 'DT', experience: '20 years', pricePerMin: 30 },
  { id: 'AST006', name: 'Rishi Kapoor', email: 'rishi@astro.com', phone: '+91 98765 00006', status: 'Approved', verificationStatus: 'Verified', specializations: ['Tarot', 'Vedic'], rating: 4.7, totalCalls: 589, totalEarnings: 235000, walletBalance: 20000, isOnline: true, registeredAt: '2025-07-22', avatar: 'RK', experience: '7 years', pricePerMin: 18 },
  { id: 'AST007', name: 'Meenakshi Iyer', email: 'meena@astro.com', phone: '+91 98765 00007', status: 'Suspended', verificationStatus: 'Verified', specializations: ['Palmistry'], rating: 4.2, totalCalls: 234, totalEarnings: 95000, walletBalance: 5000, isOnline: false, registeredAt: '2025-09-15', avatar: 'MI', experience: '5 years', pricePerMin: 12 },
  { id: 'AST008', name: 'Acharya Mishra', email: 'mishra@astro.com', phone: '+91 98765 00008', status: 'Pending', verificationStatus: 'Documents Submitted', specializations: ['Vedic', 'Lal Kitab'], rating: 0, totalCalls: 0, totalEarnings: 0, walletBalance: 0, isOnline: false, registeredAt: '2026-02-20', avatar: 'AM', experience: '18 years', pricePerMin: 28 },
  { id: 'AST009', name: 'Sujata Pandey', email: 'sujata@astro.com', phone: '+91 98765 00009', status: 'Rejected', verificationStatus: 'Failed', specializations: ['Tarot'], rating: 0, totalCalls: 0, totalEarnings: 0, walletBalance: 0, isOnline: false, registeredAt: '2026-01-10', avatar: 'SP', experience: '2 years', pricePerMin: 10 },
  { id: 'AST010', name: 'Guru Bhandarkar', email: 'guru.b@astro.com', phone: '+91 98765 00010', status: 'Approved', verificationStatus: 'Verified', specializations: ['Vedic', 'Prashna'], rating: 4.6, totalCalls: 412, totalEarnings: 180000, walletBalance: 12000, isOnline: true, registeredAt: '2025-08-30', avatar: 'GB', experience: '14 years', pricePerMin: 22 },
];

const statusColors: Record<AstroStatus, string> = {
  Approved: 'bg-green-500/10 text-green-600',
  Pending: 'bg-amber-500/10 text-amber-600',
  Suspended: 'bg-red-500/10 text-red-600',
  Rejected: 'bg-gray-500/10 text-gray-600',
};

export default function AdminAstrologersPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedAstrologer, setSelectedAstrologer] = useState<DummyAstrologer | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredList = dummyAstrologers.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && a.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummyAstrologers.length,
    approved: dummyAstrologers.filter((a) => a.status === 'Approved').length,
    pending: dummyAstrologers.filter((a) => a.status === 'Pending').length,
    suspended: dummyAstrologers.filter((a) => a.status === 'Suspended').length,
    rejected: dummyAstrologers.filter((a) => a.status === 'Rejected').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Astrologer Management</h1>
          <p className="text-muted-foreground">View, approve, suspend and manage platform astrologers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Export</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', count: counts.all, icon: <Star className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Approved', count: counts.approved, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending', count: counts.pending, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Suspended', count: counts.suspended, icon: <Ban className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Rejected', count: counts.rejected, icon: <Shield className="w-5 h-5 text-gray-500" />, bg: 'bg-gray-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.count}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search astrologers..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({counts.approved})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
          <TabsTrigger value="suspended">Suspended ({counts.suspended})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({counts.rejected})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Astrologer</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Specializations</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Rating</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Calls</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Earnings</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Online</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((a) => (
                      <tr key={a.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center text-xs font-bold text-amber-600">{a.avatar}</div>
                            <div>
                              <p className="text-sm font-medium">{a.name}</p>
                              <p className="text-xs text-muted-foreground">{a.experience} · ₹{a.pricePerMin}/min</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-1 flex-wrap">
                            {a.specializations.map((s) => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}
                          </div>
                        </td>
                        <td className="p-3"><Badge className={`${statusColors[a.status]} border-0`}>{a.status}</Badge></td>
                        <td className="p-3 text-sm">{a.rating > 0 ? `⭐ ${a.rating}` : '—'}</td>
                        <td className="p-3 text-sm">{a.totalCalls}</td>
                        <td className="p-3 text-sm font-medium">₹{a.totalEarnings.toLocaleString()}</td>
                        <td className="p-3">
                          <div className={`w-2.5 h-2.5 rounded-full ${a.isOnline ? 'bg-green-500' : 'bg-gray-300'}`} />
                        </td>
                        <td className="p-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setSelectedAstrologer(a); setShowDetailDialog(true); }}>
                                <Eye className="w-4 h-4 mr-2" />View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem><FileCheck className="w-4 h-4 mr-2" />View Documents</DropdownMenuItem>
                              <DropdownMenuItem><IndianRupee className="w-4 h-4 mr-2" />View Earnings</DropdownMenuItem>
                              <DropdownMenuItem><Calendar className="w-4 h-4 mr-2" />Schedule Interview</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {a.status === 'Pending' && (
                                <>
                                  <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                                </>
                              )}
                              {a.status === 'Approved' && (
                                <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Suspend</DropdownMenuItem>
                              )}
                              {a.status === 'Suspended' && (
                                <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Unsuspend</DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredList.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">No astrologers found.</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Astrologer Details</DialogTitle>
            <DialogDescription>{selectedAstrologer?.name}</DialogDescription>
          </DialogHeader>
          {selectedAstrologer && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center text-lg font-bold text-amber-600">{selectedAstrologer.avatar}</div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedAstrologer.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedAstrologer.email} · {selectedAstrologer.phone}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge className={`${statusColors[selectedAstrologer.status]} border-0`}>{selectedAstrologer.status}</Badge>
                    <Badge variant="outline" className="text-[10px]">{selectedAstrologer.verificationStatus}</Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Experience', value: selectedAstrologer.experience },
                  { label: 'Rate', value: `₹${selectedAstrologer.pricePerMin}/min` },
                  { label: 'Rating', value: selectedAstrologer.rating > 0 ? `⭐ ${selectedAstrologer.rating}` : 'N/A' },
                  { label: 'Total Calls', value: selectedAstrologer.totalCalls.toString() },
                  { label: 'Total Earnings', value: `₹${selectedAstrologer.totalEarnings.toLocaleString()}` },
                  { label: 'Wallet Balance', value: `₹${selectedAstrologer.walletBalance.toLocaleString()}` },
                  { label: 'Specializations', value: selectedAstrologer.specializations.join(', ') },
                  { label: 'Registered', value: selectedAstrologer.registeredAt },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
                {selectedAstrologer.status === 'Pending' && <Button>Approve</Button>}
                {selectedAstrologer.status === 'Approved' && <Button variant="destructive">Suspend</Button>}
                {selectedAstrologer.status === 'Suspended' && <Button>Unsuspend</Button>}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
