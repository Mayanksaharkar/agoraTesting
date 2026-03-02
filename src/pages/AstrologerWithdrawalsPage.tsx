import { useState } from 'react';
import { ArrowUpRight, Clock, CheckCircle, XCircle, AlertCircle, Building, CreditCard, IndianRupee, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const withdrawals = [
  { id: 'WD001', amount: 10000, method: 'Bank Transfer', account: 'HDFC ****4321', status: 'completed', requestDate: '2026-02-25', processedDate: '2026-02-27', reference: 'UTR12345678' },
  { id: 'WD002', amount: 5000, method: 'UPI', account: 'rajesh@upi', status: 'processing', requestDate: '2026-02-28', processedDate: null, reference: null },
  { id: 'WD003', amount: 8000, method: 'Bank Transfer', account: 'HDFC ****4321', status: 'completed', requestDate: '2026-02-18', processedDate: '2026-02-20', reference: 'UTR98765432' },
  { id: 'WD004', amount: 15000, method: 'Bank Transfer', account: 'HDFC ****4321', status: 'completed', requestDate: '2026-02-10', processedDate: '2026-02-12', reference: 'UTR55667788' },
  { id: 'WD005', amount: 3000, method: 'UPI', account: 'rajesh@upi', status: 'rejected', requestDate: '2026-02-05', processedDate: '2026-02-05', reference: null },
  { id: 'WD006', amount: 20000, method: 'Bank Transfer', account: 'HDFC ****4321', status: 'completed', requestDate: '2026-01-28', processedDate: '2026-01-30', reference: 'UTR33445566' },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  completed: { color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: <CheckCircle className="w-3 h-3" /> },
  processing: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: <Clock className="w-3 h-3" /> },
  rejected: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: <XCircle className="w-3 h-3" /> },
  pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: <AlertCircle className="w-3 h-3" /> },
};

export default function AstrologerWithdrawalsPage() {
  const [tab, setTab] = useState('all');

  const filtered = tab === 'all' ? withdrawals : withdrawals.filter((w) => w.status === tab);
  const totalWithdrawn = withdrawals.filter((w) => w.status === 'completed').reduce((a, w) => a + w.amount, 0);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Withdrawals</h1>
            <p className="text-xs text-muted-foreground">Track your withdrawal requests</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Withdrawn', value: `₹${totalWithdrawn.toLocaleString()}` },
            { label: 'Pending', value: `₹${withdrawals.filter((w) => w.status === 'processing').reduce((a, w) => a + w.amount, 0).toLocaleString()}` },
            { label: 'This Month', value: `₹${withdrawals.filter((w) => w.requestDate >= '2026-02-01').reduce((a, w) => a + w.amount, 0).toLocaleString()}` },
            { label: 'Total Requests', value: withdrawals.length },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Withdrawals List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <IndianRupee className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No withdrawals found</p>
            </div>
          ) : (
            filtered.map((wd) => (
              <Card key={wd.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                        {wd.method === 'Bank Transfer' ? <Building className="w-5 h-5 text-muted-foreground" /> : <CreditCard className="w-5 h-5 text-muted-foreground" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{wd.method}</p>
                          <Badge variant="outline" className={statusConfig[wd.status].color}>
                            {statusConfig[wd.status].icon}
                            <span className="ml-1 capitalize">{wd.status}</span>
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{wd.account}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Requested: {wd.requestDate}</span>
                          {wd.processedDate && <span>Processed: {wd.processedDate}</span>}
                          {wd.reference && <span>Ref: {wd.reference}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">₹{wd.amount.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">#{wd.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Bank Details */}
        <Card>
          <CardHeader><CardTitle className="text-base">Saved Accounts</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { type: 'Bank Account', details: 'HDFC Bank ****4321', holder: 'Rajesh Sharma', icon: <Building className="w-4 h-4" />, primary: true },
              { type: 'UPI', details: 'rajesh@upi', holder: 'Rajesh Sharma', icon: <CreditCard className="w-4 h-4" />, primary: false },
            ].map((acc) => (
              <div key={acc.details} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {acc.icon}
                  <div>
                    <p className="text-sm font-medium">{acc.type}: {acc.details}</p>
                    <p className="text-xs text-muted-foreground">{acc.holder}</p>
                  </div>
                </div>
                {acc.primary && <Badge>Primary</Badge>}
              </div>
            ))}
            <Button variant="outline" size="sm">+ Add Account</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
