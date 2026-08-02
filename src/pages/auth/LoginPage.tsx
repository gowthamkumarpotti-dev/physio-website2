import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Phone, ArrowRight, Package, Loader2 } from 'lucide-react';
import { useAuth, MOCK_USERS } from '../../context/AuthContext';
import toast from 'react-hot-toast';

type LoginMethod = 'email' | 'otp';

export default function LoginPage() {
  const [method, setMethod] = useState<LoginMethod>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname;

  const getDashboardPath = (role: string) => {
    if (role === 'admin') return '/admin';
    if (role === 'lender') return '/lender';
    return '/customer';
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));

    const user = MOCK_USERS[email];
    if (user && password === 'demo123') {
      login('mock_jwt_token_' + user.id, user);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}! 👋`);
      navigate(from || getDashboardPath(user.role));
    } else {
      toast.error('Invalid credentials. Use demo123 as password.');
    }
    setIsLoading(false);
  };

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setOtpSent(true);
    setIsLoading(false);
    toast.success('OTP sent to your mobile! Use 123456 for demo.');
  };

  const handleOTPLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') { toast.error('Invalid OTP. Use 123456 for demo.'); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const user = MOCK_USERS['customer@demo.com'];
    login('mock_jwt_token_otp', user);
    toast.success('Welcome! 👋');
    navigate(from || '/customer');
    setIsLoading(false);
  };

  const demoAccounts = [
    { label: 'Customer', email: 'customer@demo.com', role: 'customer', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' },
    { label: 'Lender', email: 'lender@demo.com', role: 'lender', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50' },
    { label: 'Admin', email: 'admin@demo.com', role: 'admin', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50' },
  ];

  const quickLogin = async (demoEmail: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const user = MOCK_USERS[demoEmail];
    if (user) {
      login('mock_jwt_token_' + user.id, user);
      toast.success(`Logged in as ${user.name.split(' ')[0]}! 👋`);
      navigate(getDashboardPath(user.role));
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full filter blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative"
      >
        {/* Card */}
        <div className="glass rounded-3xl p-8 shadow-2xl border border-white/10">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-emerald">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Rent<span className="text-emerald-400">Everything</span></span>
            </Link>
          </div>

          <h1 className="text-2xl font-bold text-white text-center mb-1">Welcome back</h1>
          <p className="text-slate-400 text-center text-sm mb-6">Sign in to your account</p>

          {/* Method Toggle */}
          <div className="flex bg-white/5 rounded-xl p-1 mb-6">
            {(['email', 'otp'] as const).map(m => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${method === m ? 'bg-white/10 text-white shadow' : 'text-slate-400 hover:text-slate-300'}`}
              >
                {m === 'email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                {m === 'email' ? 'Email' : 'Mobile OTP'}
              </button>
            ))}
          </div>

          {/* Email Login Form */}
          {method === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="label text-slate-300">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required
                    className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10 focus:ring-emerald-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="label text-slate-300 mb-0">Password</label>
                  <Link to="/forgot-password" className="text-xs text-emerald-400 hover:text-emerald-300">Forgot password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
                    className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10 pr-10 focus:ring-emerald-500" />
                  <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>Sign In</span><ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          )}

          {/* OTP Login Form */}
          {method === 'otp' && (
            <form onSubmit={handleOTPLogin} className="space-y-4">
              <div>
                <label className="label text-slate-300">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210"
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10 focus:ring-emerald-500" disabled={otpSent} />
                  </div>
                  {!otpSent && (
                    <button type="button" onClick={handleSendOTP} disabled={isLoading || phone.length < 10} className="btn-primary px-4 text-sm shrink-0">
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send OTP'}
                    </button>
                  )}
                </div>
              </div>
              {otpSent && (
                <>
                  <div>
                    <label className="label text-slate-300">Enter OTP</label>
                    <input type="text" value={otp} onChange={e => setOtp(e.target.value)} placeholder="123456" maxLength={6}
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 text-center text-xl tracking-[0.5em] focus:ring-emerald-500" />
                    <p className="text-xs text-slate-500 mt-1 text-center">Use 123456 for demo</p>
                  </div>
                  <button type="submit" disabled={isLoading || otp.length !== 6} className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Verify & Sign In'}
                  </button>
                </>
              )}
            </form>
          )}

          {/* Quick Demo Login */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs text-slate-500 text-center mb-3">Quick demo access</p>
            <div className="grid grid-cols-3 gap-2">
              {demoAccounts.map(({ label, email: dEmail, color }) => (
                <button
                  key={label}
                  onClick={() => quickLogin(dEmail)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all hover:scale-105 ${color}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-600 text-center mt-2">Or use email + password: demo123</p>
          </div>

          <p className="text-center text-sm text-slate-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-emerald-400 font-semibold hover:text-emerald-300">Create one →</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
