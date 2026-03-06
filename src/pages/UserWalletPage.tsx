import { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, CreditCard, Smartphone, Building, Clock, CheckCircle, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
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
  const [activeTab, setActiveTab] = useState('all');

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

  const filteredTransactions = transactions.filter(t => activeTab === 'all' || t.type === activeTab);

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-bold font-display text-emerald-950">My Wallet</h1>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-emerald-100 bg-white p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-600">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-emerald-500">Available Balance</p>
              <p className="text-2xl font-bold text-emerald-900">₹{walletBalance.toLocaleString()}</p>
            </div>
          </div>
          <Dialog open={showAddMoney} onOpenChange={setShowAddMoney}>
            <DialogTrigger asChild>
              <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-emerald-900 font-semibold h-10" size="lg">
                <Plus className="w-4 h-4 mr-2" /> Recharge Wallet
              </Button>
            </DialogTrigger>
            <DialogContent className="border-emerald-100">
              <DialogHeader>
                <DialogTitle className="text-emerald-900">Add Money to Wallet</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium text-emerald-700">Amount (₹)</label>
                  <div className="relative mt-1">
                    <IndianRupee className="absolute left-3 top-3 w-4 h-4 text-emerald-500" />
                    <Input placeholder="Enter amount" className="pl-10 text-lg border-emerald-200" value={amount}
                      onChange={e => setAmount(e.target.value.replace(/\D/g, ''))} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickAmounts.map(a => (
                    <button key={a}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        amount === String(a)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                      onClick={() => setAmount(String(a))}>₹{a}</button>
                  ))}
                </div>
                <div className="border-t border-emerald-100 pt-4">
                  <label className="text-sm font-medium text-emerald-700 mb-2 block">Payment Method</label>
                  <div className="space-y-2">
                    {[
                      { id: 'upi', label: 'UPI / Google Pay', icon: Smartphone },
                      { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'netbanking', label: 'Net Banking', icon: Building },
                    ].map(m => (
                      <div key={m.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          paymentMethod === m.id ? 'border-emerald-500 bg-emerald-50' : 'border-emerald-100'
                        }`}
                        onClick={() => setPaymentMethod(m.id)}>
                        <m.icon className="w-5 h-5 text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-800">{m.label}</span>
                        <div className={`ml-auto w-4 h-4 rounded-full border-2 ${
                          paymentMethod === m.id ? 'border-emerald-600 bg-emerald-600' : 'border-emerald-300'
                        }`} />
                      </div>
                    ))}
                  </div>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" size="lg" onClick={handleAddMoney}>
                  Add ₹{amount || '0'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-5 flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-green-50">
            <ArrowDownLeft className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-emerald-500">Total Credits</p>
            <p className="text-xl font-bold text-green-600">₹{totalCredits.toLocaleString()}</p>
            <p className="text-[11px] text-emerald-400">This month</p>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-5 flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-red-50">
            <ArrowUpRight className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="text-xs text-emerald-500">Total Debits</p>
            <p className="text-xl font-bold text-red-500">₹{totalDebits.toLocaleString()}</p>
            <p className="text-[11px] text-emerald-400">This month</p>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="rounded-xl border border-emerald-100 bg-white">
        <div className="p-4 border-b border-emerald-50">
          <h2 className="font-semibold text-emerald-900">Transaction History</h2>
          <div className="flex gap-1 mt-3 bg-emerald-50 rounded-lg p-1 w-fit">
            {[
              { key: 'all', label: 'All' },
              { key: 'credit', label: 'Credits' },
              { key: 'debit', label: 'Debits' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeTab === tab.key
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-600 hover:text-emerald-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 space-y-2">
          {filteredTransactions.map(t => (
            <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg border border-emerald-50 hover:bg-emerald-50/50 transition-colors">
              <div className={`p-2 rounded-lg ${t.type === 'credit' ? 'bg-green-50' : 'bg-red-50'}`}>
                {t.type === 'credit' ? <ArrowDownLeft className="w-4 h-4 text-green-600" /> : <ArrowUpRight className="w-4 h-4 text-red-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-emerald-900 truncate">{t.desc}</p>
                <p className="text-[11px] text-emerald-500 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> {t.date} at {t.time}
                  <span className="bg-emerald-50 text-emerald-600 px-1.5 py-0 rounded text-[10px]">{t.method}</span>
                </p>
              </div>
              <div className="text-right">
                <p className={`font-bold text-sm ${t.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>
                  {t.type === 'credit' ? '+' : '-'}₹{t.amount}
                </p>
                <div className="flex items-center gap-1 justify-end">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span className="text-[10px] text-emerald-400 capitalize">{t.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
