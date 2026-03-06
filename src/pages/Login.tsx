import { useState } from 'react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Star, Eye, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Login() {
  const { login, loginWithToken, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [jwtToken, setJwtToken] = useState('');
  const [showTokenField, setShowTokenField] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (jwtToken.trim()) {
      loginWithToken(jwtToken.trim(), role);
      navigate(role === 'astrologer' ? '/astrologer' : '/user');
      return;
    }

    try {
      await login(email, password, role);
      navigate(role === 'astrologer' ? '/astrologer' : '/user');
      toast({ title: 'Welcome!', description: 'Login successful' });
    } catch {
      toast({ title: 'Login Failed', description: 'Check your credentials', variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-50 flex items-center justify-center p-4">
      {/* Decorative circles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-yellow-100/30 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-600 mb-4 shadow-lg shadow-emerald-200">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold font-display text-emerald-900">Ek Bhavishya</h1>
          <p className="text-emerald-500 mt-2 text-sm">Connect with the cosmos in real-time</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white border border-emerald-100 p-8 shadow-xl shadow-emerald-100/50">
          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole('astrologer')}
              className={`flex items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                role === 'astrologer'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-emerald-100 text-emerald-400 hover:border-emerald-200'
              }`}
            >
              <Star className="w-5 h-5" />
              <div className="text-left">
                <div className="font-semibold text-sm">Astrologer</div>
                <div className="text-xs opacity-70">Broadcast</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setRole('user')}
              className={`flex items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                role === 'user'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-emerald-100 text-emerald-400 hover:border-emerald-200'
              }`}
            >
              <Eye className="w-5 h-5" />
              <div className="text-left">
                <div className="font-semibold text-sm">User</div>
                <div className="text-xs opacity-70">Watch</div>
              </div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!showTokenField && (
              <>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-emerald-700">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder={role === 'astrologer' ? 'astrologer@example.com' : 'user@example.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder:text-emerald-300"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-sm font-medium text-emerald-700">Password</label>
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder:text-emerald-300"
                  />
                </div>
              </>
            )}

            {showTokenField && (
              <div className="space-y-1.5">
                <label htmlFor="jwt" className="text-sm font-medium text-emerald-700">JWT Token</label>
                <input
                  id="jwt"
                  placeholder="eyJhbGciOiJIUzI1NiIs..."
                  value={jwtToken}
                  onChange={(e) => setJwtToken(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder:text-emerald-300"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>Sign In as {role === 'astrologer' ? 'Astrologer' : 'User'}</>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowTokenField(!showTokenField)}
            className="mt-4 text-xs text-emerald-400 hover:text-emerald-600 transition-colors w-full text-center"
          >
            {showTokenField ? '← Back to email login' : 'Quick login with JWT token →'}
          </button>
        </div>

        <p className="text-center text-xs text-emerald-400 mt-6">© 2025 Ek Bhavishya. All rights reserved.</p>
      </div>
    </div>
  );
}
