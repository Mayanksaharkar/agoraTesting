import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Mail, Lock, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<'email' | 'otp' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: 'Required', description: 'Please enter your email', variant: 'destructive' });
      return;
    }
    toast({ title: 'OTP Sent', description: `Reset code sent to ${email}` });
    setStep('otp');
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      toast({ title: 'Invalid OTP', description: 'Enter a valid code', variant: 'destructive' });
      return;
    }
    setStep('reset');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8 || newPassword !== confirmPassword) {
      toast({ title: 'Error', description: 'Passwords must match and be 8+ characters', variant: 'destructive' });
      return;
    }
    setStep('done');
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
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gold-gradient mb-4">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-display">
            {step === 'done' ? 'Password Reset!' : 'Forgot Password'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {step === 'email' && 'Enter your email to receive a reset code'}
            {step === 'otp' && `Enter the code sent to ${email}`}
            {step === 'reset' && 'Create your new password'}
            {step === 'done' && 'Your password has been reset successfully'}
          </p>
        </div>

        <div className="rounded-2xl bg-card border border-border p-8 card-glow">
          {step === 'email' && (
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="you@example.com" className="pl-10"
                    value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>
              <Button type="submit" className="w-full gold-gradient text-primary-foreground" size="lg">
                Send Reset Code <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <Label htmlFor="otp">Verification Code</Label>
                <Input id="otp" placeholder="Enter 6-digit code" className="mt-1 text-center text-lg tracking-widest"
                  maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} />
              </div>
              <Button type="submit" className="w-full gold-gradient text-primary-foreground" size="lg">
                Verify Code <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <button type="button" onClick={() => setStep('email')} className="w-full text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1">
                <ArrowLeft className="w-4 h-4" /> Change email
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <Label htmlFor="newPass">New Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input id="newPass" type="password" placeholder="Min 8 characters" className="pl-10"
                    value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                </div>
              </div>
              <div>
                <Label htmlFor="confirmPass">Confirm Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input id="confirmPass" type="password" placeholder="Re-enter password" className="pl-10"
                    value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                </div>
              </div>
              <Button type="submit" className="w-full gold-gradient text-primary-foreground" size="lg">
                Reset Password <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          )}

          {step === 'done' && (
            <div className="text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <p className="text-muted-foreground">You can now login with your new password.</p>
              <Button className="w-full gold-gradient text-primary-foreground" size="lg" onClick={() => navigate('/login')}>
                Go to Login <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step !== 'done' && (
            <p className="text-center text-sm text-muted-foreground mt-6">
              Remember your password?{' '}
              <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
