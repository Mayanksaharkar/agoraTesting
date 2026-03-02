import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, ArrowRight, User, Mail, Phone, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '', gender: 'male', dob: '',
  });

  const handleChange = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!form.fullName || !form.email || !form.phone) {
        toast({ title: 'Missing fields', description: 'Please fill all required fields', variant: 'destructive' });
        return;
      }
      setStep(2);
    } else {
      if (!form.password || form.password !== form.confirmPassword) {
        toast({ title: 'Password mismatch', description: 'Passwords do not match', variant: 'destructive' });
        return;
      }
      toast({ title: 'OTP Sent!', description: 'A verification code has been sent to your phone' });
      navigate('/verify-otp', { state: { phone: form.phone, email: form.email } });
    }
  };

  return (
    <div className="min-h-screen cosmic-gradient flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="absolute w-1 h-1 rounded-full bg-foreground/20"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, opacity: Math.random() * 0.4 + 0.1 }} />
        ))}
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gold-gradient mb-4">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-display">Create Account</h1>
          <p className="text-muted-foreground mt-2">Join Ek-Bhavishya today</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>1</div>
          <div className={`w-16 h-1 rounded ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>2</div>
          <div className={`w-16 h-1 rounded bg-muted`} />
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium bg-muted text-muted-foreground">3</div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-8 card-glow">
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 ? (
              <>
                <h3 className="font-semibold text-lg mb-4">Personal Information</h3>
                <div>
                  <Label htmlFor="fullName">Full Name *</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="fullName" placeholder="Enter your full name" className="pl-10"
                      value={form.fullName} onChange={e => handleChange('fullName', e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" className="pl-10"
                      value={form.email} onChange={e => handleChange('email', e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="phone" placeholder="+91 98765 43210" className="pl-10"
                      value={form.phone} onChange={e => handleChange('phone', e.target.value)} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Gender</Label>
                    <select className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 text-sm"
                      value={form.gender} onChange={e => handleChange('gender', e.target.value)}>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" type="date" className="mt-1" value={form.dob} onChange={e => handleChange('dob', e.target.value)} />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-semibold text-lg mb-4">Set Password</h3>
                <div>
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Min 8 characters" className="pl-10 pr-10"
                      value={form.password} onChange={e => handleChange('password', e.target.value)} />
                    <button type="button" className="absolute right-3 top-3 text-muted-foreground" onClick={() => setShowPassword(p => !p)}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input id="confirmPassword" type="password" placeholder="Re-enter password" className="pl-10"
                      value={form.confirmPassword} onChange={e => handleChange('confirmPassword', e.target.value)} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character.</p>
              </>
            )}

            <div className="flex gap-3 pt-2">
              {step > 1 && (
                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>Back</Button>
              )}
              <Button type="submit" className="flex-1 gold-gradient text-primary-foreground">
                {step === 1 ? 'Next' : 'Create Account'} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
