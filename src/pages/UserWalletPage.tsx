import { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, CreditCard, Smartphone, Building, Clock, CheckCircle, XCircle, IndianRupee } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const transactions = [
  { id: 't1', type: 'credit', desc: 'Wallet Recharge', amount: 500, date: '2025-01-15', time: '2:30 PM', status: 'completed', method: 'UPI' },
  { id: 't2', type: 'debit', desc: 'Call with Pandit Sharma', amount: 375, date: '2025-01-15', time: '11:00 AM', status: 'completed', method: 'Wallet' },
  { id: 't3', type: 'credit', desc: 'Refund - Missed Call', amount: 50, date: '2025-01-14', time: '5:45 PM', status: 'completed', method: 'System' },
  { id: 't4', type: 'debit', desc: 'Course: Vedic Basics', amount: 999, date: '2025-01-13', time: '9:00 AM', status: 'completed', method: 'Wallet' },
  { id: 't5', type: 'debit', desc: 'Video Call with Jyotishi Devi', amount: 240, date: '2025-01-12', time: '3:15 PM', status: 'completed', method: 'Wallet' },
  { id: 't6', type: 'credit', desc: 'Wallet Recharge', amount: 1000, date: '2025-01-10', time: '10:00 AM', status: 'completed', method: 'Card' },
  { id: 't7', type: 'debit', desc: 'Remedy Booking', amount: 299, date: '2025-01-09', time: '7:00 PM', status: 'completed', method: 'Wallet' },
  { id: 't8', type: 'credit', desc: 'Cashback Reward', amount: 75, date: '2025-01-08', time: '12:00 PM', status: 'completed', method: 'System' },
];

const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

export default function UserWalletPage() {
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [showAddMoney, setShowAddMoney] = useState(false);

  const walletBalance = 1250;
  const totalCredits = transactions.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
  const totalDebits = transactions.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);

  const handleAddMoney = () => {
    if (!amount || Number(amount) < 50) {
      toast({ title: 'Minimum ₹50', description: 'Please enter at least ₹50', variant: 'destructive' });
      return;
    }
    toast({ title: 'Money Added!', description: `₹${amount} has been added to your wallet` });
    setShowAddMoney(false);
    setAmount('');
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold font-display">My Wallet</h1>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-xl gold-gradient">
                <Wallet className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Available Balance</p>
                <p className="text-3xl font-bold">₹{walletBalance.toLocaleString()}</p>
              </div>
            </div>
            <Dialog open={showAddMoney} onOpenChange={setShowAddMoney}>
              <DialogTrigger asChild>
                <Button className="w-full gold-gradient text-primary-foreground" size="lg">
                  <Plus className="w-4 h-4 mr-2" /> Add Money
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Money to Wallet</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium">Amount (₹)</label>
                    <div className="relative mt-1">
                      <IndianRupee className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="Enter amount" className="pl-10 text-lg" value={amount}
                        onChange={e => setAmount(e.target.value.replace(/\D/g, ''))} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickAmounts.map(a => (
                      <Button key={a} variant={amount === String(a) ? 'default' : 'outline'} size="sm"
                        onClick={() => setAmount(String(a))}>₹{a}</Button>
                    ))}
                  </div>
                  <Separator />
                  <div>
                    <label className="text-sm font-medium mb-2 block">Payment Method</label>
                    <div className="space-y-2">
                      {[
                        { id: 'upi', label: 'UPI / Google Pay', icon: Smartphone },
                        { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                        { id: 'netbanking', label: 'Net Banking', icon: Building },
                      ].map(m => (
                        <div key={m.id}
                          className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${paymentMethod === m.id ? 'border-primary bg-primary/5' : 'border-border'}`}
                          onClick={() => setPaymentMethod(m.id)}>
                          <m.icon className="w-5 h-5 text-muted-foreground" />
                          <span className="text-sm font-medium">{m.label}</span>
                          <div className={`ml-auto w-4 h-4 rounded-full border-2 ${paymentMethod === m.id ? 'border-primary bg-primary' : 'border-muted-foreground/30'}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full gold-gradient text-primary-foreground" size="lg" onClick={handleAddMoney}>
                    Add ₹{amount || '0'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-500/10">
              <ArrowDownLeft className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Credits</p>
              <p className="text-2xl font-bold text-green-500">₹{totalCredits.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">This month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-500/10">
              <ArrowUpRight className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Debits</p>
              <p className="text-2xl font-bold text-red-500">₹{totalDebits.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">This month</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="credit">Credits</TabsTrigger>
              <TabsTrigger value="debit">Debits</TabsTrigger>
            </TabsList>
            {['all', 'credit', 'debit'].map(tab => (
              <TabsContent key={tab} value={tab} className="mt-4">
                <div className="space-y-2">
                  {transactions
                    .filter(t => tab === 'all' || t.type === tab)
                    .map(t => (
                      <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                        <div className={`p-2 rounded-lg ${t.type === 'credit' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                          {t.type === 'credit' ? <ArrowDownLeft className="w-4 h-4 text-green-500" /> : <ArrowUpRight className="w-4 h-4 text-red-500" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{t.desc}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-2">
                            <Clock className="w-3 h-3" /> {t.date} at {t.time}
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0">{t.method}</Badge>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold text-sm ${t.type === 'credit' ? 'text-green-500' : 'text-red-500'}`}>
                            {t.type === 'credit' ? '+' : '-'}₹{t.amount}
                          </p>
                          <div className="flex items-center gap-1 justify-end">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span className="text-[10px] text-muted-foreground capitalize">{t.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
