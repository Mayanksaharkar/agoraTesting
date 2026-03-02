import { useState } from 'react';
import { CreditCard, Search, CheckCircle, XCircle, Clock, IndianRupee, ArrowUpRight, Ban } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

type WithdrawalStatus = 'Pending' | 'Processing' | 'Completed' | 'Rejected';

interface DummyWithdrawal {
  id: string;
  astrologerName: string;
  astrologerId: string;
  amount: number;
  bankAccount: string;
  ifsc: string;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt: string | null;
  walletBalance: number;
}

const dummyWithdrawals: DummyWithdrawal[] = [
  { id: 'WDR001', astrologerName: 'Pandit Sharma', astrologerId: 'AST001', amount: 15000, bankAccount: '****4521', ifsc: 'SBIN0001234', status: 'Pending', requestedAt: '2026-02-28 10:00', processedAt: null, walletBalance: 24500 },
  { id: 'WDR002', astrologerName: 'Jyotishi Devi', astrologerId: 'AST002', amount: 22000, bankAccount: '****7890', ifsc: 'HDFC0005678', status: 'Pending', requestedAt: '2026-02-27 14:30', processedAt: null, walletBalance: 32000 },
  { id: 'WDR003', astrologerName: 'Astro Gupta', astrologerId: 'AST003', amount: 10000, bankAccount: '****3456', ifsc: 'ICIC0009012', status: 'Processing', requestedAt: '2026-02-26 09:15', processedAt: null, walletBalance: 18000 },
  { id: 'WDR004', astrologerName: 'Dr. Tiwari', astrologerId: 'AST005', amount: 8000, bankAccount: '****6789', ifsc: 'PUNB0003456', status: 'Completed', requestedAt: '2026-02-24 11:00', processedAt: '2026-02-25 16:00', walletBalance: 15000 },
  { id: 'WDR005', astrologerName: 'Rishi Kapoor', astrologerId: 'AST006', amount: 12000, bankAccount: '****1234', ifsc: 'BARB0007890', status: 'Completed', requestedAt: '2026-02-22 08:00', processedAt: '2026-02-23 10:30', walletBalance: 20000 },
  { id: 'WDR006', astrologerName: 'Meenakshi Iyer', astrologerId: 'AST007', amount: 5000, bankAccount: '****5678', ifsc: 'CNRB0001234', status: 'Rejected', requestedAt: '2026-02-20 15:00', processedAt: '2026-02-21 09:00', walletBalance: 5000 },
  { id: 'WDR007', astrologerName: 'Guru Bhandarkar', astrologerId: 'AST010', amount: 18000, bankAccount: '****2345', ifsc: 'SBIN0005678', status: 'Pending', requestedAt: '2026-02-28 16:00', processedAt: null, walletBalance: 12000 },
  { id: 'WDR008', astrologerName: 'Pandit Sharma', astrologerId: 'AST001', amount: 20000, bankAccount: '****4521', ifsc: 'SBIN0001234', status: 'Completed', requestedAt: '2026-02-15 12:00', processedAt: '2026-02-16 14:00', walletBalance: 24500 },
];

const statusColors: Record<WithdrawalStatus, string> = {
  Pending: 'bg-amber-500/10 text-amber-600',
  Processing: 'bg-blue-500/10 text-blue-600',
  Completed: 'bg-green-500/10 text-green-600',
  Rejected: 'bg-red-500/10 text-red-600',
};

export default function AdminWithdrawalsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<DummyWithdrawal | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  const filteredList = dummyWithdrawals.filter((w) => {
    const matchSearch = w.astrologerName.toLowerCase().includes(search.toLowerCase()) || w.id.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && w.status.toLowerCase() === activeTab;
  });

  const totalPending = dummyWithdrawals.filter((w) => w.status === 'Pending').reduce((sum, w) => sum + w.amount, 0);
  const totalProcessed = dummyWithdrawals.filter((w) => w.status === 'Completed').reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Withdrawal Management</h1>
          <p className="text-muted-foreground">Process astrologer withdrawal requests</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', value: dummyWithdrawals.length.toString(), icon: <CreditCard className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Pending Amount', value: `₹${totalPending.toLocaleString()}`, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Processed Amount', value: `₹${totalProcessed.toLocaleString()}`, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending Count', value: dummyWithdrawals.filter((w) => w.status === 'Pending').length.toString(), icon: <ArrowUpRight className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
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
        <Input placeholder="Search by astrologer or request ID..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummyWithdrawals.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Request ID</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Astrologer</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Amount</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Bank</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Requested</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((w) => (
                      <tr key={w.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3 text-sm font-mono">{w.id}</td>
                        <td className="p-3">
                          <p className="text-sm font-medium">{w.astrologerName}</p>
                          <p className="text-xs text-muted-foreground">{w.astrologerId}</p>
                        </td>
                        <td className="p-3 text-sm font-semibold">₹{w.amount.toLocaleString()}</td>
                        <td className="p-3">
                          <p className="text-sm">{w.bankAccount}</p>
                          <p className="text-xs text-muted-foreground">{w.ifsc}</p>
                        </td>
                        <td className="p-3"><Badge className={`${statusColors[w.status]} border-0`}>{w.status}</Badge></td>
                        <td className="p-3 text-xs text-muted-foreground">{w.requestedAt}</td>
                        <td className="p-3 text-right">
                          <Button variant="ghost" size="sm" onClick={() => { setSelectedWithdrawal(w); setShowDialog(true); }}>
                            Review
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Withdrawal Request</DialogTitle>
            <DialogDescription>{selectedWithdrawal?.id}</DialogDescription>
          </DialogHeader>
          {selectedWithdrawal && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Astrologer', value: selectedWithdrawal.astrologerName },
                  { label: 'Amount', value: `₹${selectedWithdrawal.amount.toLocaleString()}` },
                  { label: 'Bank Account', value: selectedWithdrawal.bankAccount },
                  { label: 'IFSC Code', value: selectedWithdrawal.ifsc },
                  { label: 'Wallet Balance', value: `₹${selectedWithdrawal.walletBalance.toLocaleString()}` },
                  { label: 'Requested At', value: selectedWithdrawal.requestedAt },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
              {selectedWithdrawal.amount > selectedWithdrawal.walletBalance && (
                <div className="p-3 bg-red-500/10 rounded-lg text-sm text-red-600">
                  Warning: Requested amount exceeds current wallet balance!
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDialog(false)}>Close</Button>
                {selectedWithdrawal.status === 'Pending' && (
                  <>
                    <Button variant="destructive">Reject</Button>
                    <Button>Approve & Process</Button>
                  </>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
