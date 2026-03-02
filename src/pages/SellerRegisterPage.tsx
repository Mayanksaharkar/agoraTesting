import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Store, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const steps = ['Business Info', 'Personal Details', 'Verification'];

export default function SellerRegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    businessName: '', businessType: '', gstNumber: '', description: '',
    ownerName: '', email: '', phone: '', password: '', confirmPassword: '',
    address: '', city: '', state: '', pincode: '',
  });

  const set = (key: string, val: string) => setForm({ ...form, [key]: val });

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/seller/verify-otp');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center mx-auto">
            <Store className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">Register as Seller</h1>
          <p className="text-sm text-muted-foreground">Start selling on Ek-Bhavishya</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i < step ? 'bg-green-500 text-white' : i === step ? 'gold-gradient text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs hidden sm:inline ${i === step ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>{s}</span>
              {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <Label>Business Name</Label>
                <Input placeholder="Your Shop Name" value={form.businessName} onChange={(e) => set('businessName', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Business Type</Label>
                <Select value={form.businessType} onValueChange={(v) => set('businessType', v)}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="proprietorship">Proprietorship</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="pvtltd">Pvt Ltd</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>GST Number (Optional)</Label>
                <Input placeholder="22AAAAA0000A1Z5" value={form.gstNumber} onChange={(e) => set('gstNumber', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Business Description</Label>
                <Textarea placeholder="Describe your business..." value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label>Owner Name</Label>
                <Input placeholder="Full Name" value={form.ownerName} onChange={(e) => set('ownerName', e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="seller@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input placeholder="+91 9876543210" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" placeholder="Min 8 characters" value={form.password} onChange={(e) => set('password', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Confirm Password</Label>
                  <Input type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => set('confirmPassword', e.target.value)} />
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label>Business Address</Label>
                <Textarea placeholder="Full address" value={form.address} onChange={(e) => set('address', e.target.value)} rows={2} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input placeholder="Mumbai" value={form.city} onChange={(e) => set('city', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>State</Label>
                  <Input placeholder="Maharashtra" value={form.state} onChange={(e) => set('state', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Pincode</Label>
                  <Input placeholder="400001" value={form.pincode} onChange={(e) => set('pincode', e.target.value)} />
                </div>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg text-sm text-muted-foreground">
                By registering, you agree to our <span className="text-primary cursor-pointer">Terms of Service</span> and <span className="text-primary cursor-pointer">Seller Policy</span>.
              </div>
            </>
          )}

          {/* Nav Buttons */}
          <div className="flex justify-between pt-2">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}><ArrowLeft className="w-4 h-4 mr-1" />Back</Button>
            ) : <div />}
            {step < steps.length - 1 ? (
              <Button className="gold-gradient text-primary-foreground" onClick={() => setStep(step + 1)}>Next<ArrowRight className="w-4 h-4 ml-1" /></Button>
            ) : (
              <Button className="gold-gradient text-primary-foreground" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Registering...' : 'Create Account'}
              </Button>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/seller/login" className="text-primary hover:underline font-medium">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
