import { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, IndianRupee, TrendingUp, Calendar, Filter, CreditCard, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const walletData = {
  balance: 24500,
  totalEarnings: 485000,
  pendingWithdrawals: 5000,
  thisMonthEarnings: 32000,
};

const transactions = [
  { id: 'TXN001', type: 'credit', description: 'Audio call with Ravi Kumar (22 min)', amount: 385, date: '2026-02-28', time: '14:32', method: 'Call' },
  { id: 'TXN002', type: 'credit', description: 'Video call with Priya Mehta (15 min)', amount: 420, date: '2026-02-28', time: '11:15', method: 'Call' },
  { id: 'TXN003', type: 'debit', description: 'Withdrawal to Bank Account', amount: 10000, date: '2026-02-27', time: '09:00', method: 'Bank Transfer' },
  { id: 'TXN004', type: 'credit', description: 'Remedy booking - VIP E-Pooja', amount: 1049, date: '2026-02-27', time: '16:45', method: 'Remedy' },
  { id: 'TXN005', type: 'credit', description: 'Chat session with Ankit Singh (30 min)', amount: 315, date: '2026-02-26', time: '20:10', method: 'Chat' },
  { id: 'TXN006', type: 'credit', description: 'Course enrollment - Vedic Basics', amount: 699, date: '2026-02-26', time: '10:00', method: 'Course' },
  { id: 'TXN007', type: 'debit', description: 'Withdrawal to UPI', amount: 5000, date: '2026-02-25', time: '12:00', method: 'UPI' },
  { id: 'TXN008', type: 'credit', description: 'Referral reward - Neha joined', amount: 6000, date: '2026-02-24', time: '08:00', method: 'Referral' },
  { id: 'TXN009', type: 'credit', description: 'Audio call with Meera Joshi (45 min)', amount: 787, date: '2026-02-23', time: '15:30', method: 'Call' },
  { id: 'TXN010', type: 'credit', description: 'Live session tips', amount: 250, date: '2026-02-22', time: '21:00', method: 'Live' },
];

export default function AstrologerWalletPage() {
  const [tab, setTab] = useState('all');

  const filtered = tab === 'all' ? transactions : transactions.filter((t) => t.type === tab);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Wallet</h1>
            <p className="text-xs text-muted-foreground">Your earnings and transactions</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gold-gradient text-primary-foreground">
                <ArrowUpRight className="w-4 h-4 mr-2" />Withdraw
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Withdraw Funds</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Available balance: <span className="font-bold text-foreground">₹{walletData.balance.toLocaleString()}</span></p>
                <div>
                  <label className="text-sm font-medium">Amount (₹)</label>
                  <Input type="number" placeholder="Enter amount" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Withdraw to</label>
                  <Select defaultValue="bank">
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank"><div className="flex items-center gap-2"><Building className="w-4 h-4" />Bank Account (HDFC ****4321)</div></SelectItem>
                      <SelectItem value="upi"><div className="flex items-center gap-2"><CreditCard className="w-4 h-4" />UPI (rajesh@upi)</div></SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-xs text-muted-foreground">Processing time: 2-3 business days for bank, instant for UPI</p>
                <Button className="w-full gold-gradient text-primary-foreground">Request Withdrawal</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Balance Cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Available Balance', value: `₹${walletData.balance.toLocaleString()}`, icon: <Wallet className="w-5 h-5" />, highlight: true },
            { label: 'Total Lifetime Earnings', value: `₹${(walletData.totalEarnings / 1000).toFixed(0)}k`, icon: <TrendingUp className="w-5 h-5" /> },
            { label: 'This Month', value: `₹${walletData.thisMonthEarnings.toLocaleString()}`, icon: <Calendar className="w-5 h-5" /> },
            { label: 'Pending Withdrawals', value: `₹${walletData.pendingWithdrawals.toLocaleString()}`, icon: <ArrowUpRight className="w-5 h-5" /> },
          ].map((card) => (
            <Card key={card.label} className={card.highlight ? 'border-primary/50 gold-gradient' : ''}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`${card.highlight ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{card.icon}</span>
                </div>
                <p className={`text-2xl font-bold ${card.highlight ? 'text-primary-foreground' : ''}`}>{card.value}</p>
                <p className={`text-xs mt-1 ${card.highlight ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{card.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transaction Filters */}
        <div className="flex items-center justify-between">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="credit">Credits</TabsTrigger>
              <TabsTrigger value="debit">Debits</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Transactions */}
        <div className="space-y-2">
          {filtered.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'credit' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                  {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5 text-green-400" /> : <ArrowUpRight className="w-5 h-5 text-red-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{tx.description}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{tx.date} at {tx.time}</span>
                    <Badge variant="outline" className="text-[10px] h-4">{tx.method}</Badge>
                  </div>
                </div>
              </div>
              <span className={`font-bold ${tx.type === 'credit' ? 'text-green-400' : 'text-red-400'}`}>
                {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
