import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function OTPVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const phone = (location.state as any)?.phone || '+91 98765 43210';
  const email = (location.state as any)?.email || 'user@example.com';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.charAt(value.length - 1);
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length !== 6) {
      toast({ title: 'Invalid OTP', description: 'Please enter all 6 digits', variant: 'destructive' });
      return;
    }
    toast({ title: 'Verified!', description: 'Your account has been verified successfully' });
    navigate('/login');
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    toast({ title: 'OTP Resent', description: 'A new code has been sent to your phone' });
    inputRefs.current[0]?.focus();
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
          <h1 className="text-3xl font-bold font-display">Verify OTP</h1>
          <p className="text-muted-foreground mt-2">
            Enter the 6-digit code sent to<br />
            <span className="text-foreground font-medium">{phone}</span>
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium bg-primary text-primary-foreground">✓</div>
          <div className="w-16 h-1 rounded bg-primary" />
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium bg-primary text-primary-foreground">✓</div>
          <div className="w-16 h-1 rounded bg-primary" />
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium bg-primary text-primary-foreground">3</div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-8 card-glow">
          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={el => { inputRefs.current[idx] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(idx, e.target.value)}
                onKeyDown={e => handleKeyDown(idx, e)}
                className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            ))}
          </div>

          {/* Timer */}
          <div className="text-center mb-6">
            {canResend ? (
              <button onClick={handleResend} className="text-primary font-medium text-sm flex items-center gap-1 mx-auto hover:underline">
                <RotateCw className="w-4 h-4" /> Resend OTP
              </button>
            ) : (
              <p className="text-sm text-muted-foreground">
                Resend code in <span className="text-foreground font-medium">{timer}s</span>
              </p>
            )}
          </div>

          <Button className="w-full gold-gradient text-primary-foreground" size="lg" onClick={handleVerify}>
            Verify & Continue <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            Didn't receive the code? Check your spam folder or{' '}
            <Link to="/register" className="text-primary hover:underline">change number</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
