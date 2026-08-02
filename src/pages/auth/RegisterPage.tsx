import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, Eye, EyeOff, Package, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { UserRole } from '../../types';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) { toast.error("Passwords don't match"); return; }
    if (password.length < 8) { toast.error('Password must be 8+ characters'); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    setStep(2);
    toast.success('OTP sent to your email! Use 123456 for demo.');
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') { toast.error('Invalid OTP. Use 123456 for demo.'); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const newUser = {
      id: 'u_new_' + Date.now(),
      name, email, phone, role,
      isVerified: true,
      createdAt: new Date().toISOString(),
      kycStatus: 'not_submitted' as const,
      walletBalance: 0,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
    };
    login('mock_jwt_new_user', newUser);
    toast.success(`Welcome to RentEverything, ${name.split(' ')[0]}! 🎉`);
    navigate(role === 'lender' ? '/lender/kyc' : '/customer');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-[80px]" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full filter blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-3xl p-8 shadow-2xl border border-white/10">
          <div className="flex justify-center mb-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Rent<span className="text-emerald-400">Everything</span></span>
            </Link>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2].map(s => (
              <React.Fragment key={s}>
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all ${step >= s ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-400'}`}>
                  {step > s ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 2 && <div className={`flex-1 h-0.5 rounded transition-all ${step > s ? 'bg-emerald-500' : 'bg-white/10'}`} />}
              </React.Fragment>
            ))}
          </div>

          {step === 1 && (
            <>
              <h1 className="text-2xl font-bold text-white mb-1">Create Account</h1>
              <p className="text-slate-400 text-sm mb-6">Join 240,000+ users on RentEverything</p>

              {/* Role Selector */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {(['customer', 'lender'] as UserRole[]).map(r => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all ${role === r ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-white/10 text-slate-400 hover:border-white/20'}`}
                  >
                    {r === 'customer' ? '🛒 Rent Items' : '📦 List Items'}
                    <p className="text-xs font-normal mt-0.5 opacity-70">{r === 'customer' ? 'I want to rent' : 'I want to earn'}</p>
                  </button>
                ))}
              </div>

              <form onSubmit={handleStep1} className="space-y-4">
                <div>
                  <label className="label text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Arjun Sharma" required
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10" />
                  </div>
                </div>
                <div>
                  <label className="label text-slate-300">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10" />
                  </div>
                </div>
                <div>
                  <label className="label text-slate-300">Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" required
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10" />
                  </div>
                </div>
                <div>
                  <label className="label text-slate-300">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 8 characters" required minLength={8}
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10 pr-10" />
                    <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="label text-slate-300">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type={showPw ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm your password" required
                      className="input bg-white/5 border-white/10 text-white placeholder-slate-500 pl-10" />
                  </div>
                </div>
                <p className="text-xs text-slate-500">By registering you agree to our <Link to="/terms" className="text-emerald-400">Terms</Link> and <Link to="/privacy" className="text-emerald-400">Privacy Policy</Link>.</p>
                <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>Continue</span><ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-2xl font-bold text-white mb-1">Verify Email</h1>
              <p className="text-slate-400 text-sm mb-6">We sent a 6-digit OTP to <span className="text-white">{email}</span></p>
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div>
                  <label className="label text-slate-300">Enter OTP</label>
                  <input type="text" value={otp} onChange={e => setOtp(e.target.value)} placeholder="123456" maxLength={6}
                    className="input bg-white/5 border-white/10 text-white placeholder-slate-500 text-center text-2xl tracking-[0.6em] font-bold" />
                  <p className="text-xs text-slate-500 mt-1 text-center">Use 123456 for demo</p>
                </div>
                <button type="submit" disabled={isLoading || otp.length !== 6} className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><CheckCircle className="w-4 h-4" /><span>Verify & Create Account</span></>}
                </button>
                <button type="button" onClick={() => setStep(1)} className="btn-secondary w-full py-3">Back</button>
              </form>
            </>
          )}

          <p className="text-center text-sm text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 font-semibold hover:text-emerald-300">Sign In →</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
