import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Upload, CheckCircle, Clock, AlertCircle, User, CreditCard, FileText, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/layout/PortalLayout';
import toast from 'react-hot-toast';

const DOCS = [
  { key: 'aadhaar', label: 'Aadhaar Card', icon: User, desc: 'Front and back of Aadhaar' },
  { key: 'pan', label: 'PAN Card', icon: CreditCard, desc: 'Clear photo of PAN card' },
  { key: 'selfie', label: 'Selfie with Aadhaar', icon: User, desc: 'Hold Aadhaar next to face' },
  { key: 'address', label: 'Address Proof', icon: FileText, desc: 'Utility bill / Bank statement' },
];

export default function KYCPage() {
  const { user, updateUser } = useAuth();
  const [uploads, setUploads] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(user?.kycStatus === 'pending' || user?.kycStatus === 'approved');

  const handleUpload = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      if (ev.target?.result) setUploads(prev => ({ ...prev, [key]: ev.target!.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (Object.keys(uploads).length < 4) { toast.error('Please upload all required documents'); return; }
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 2000));
    updateUser({ kycStatus: 'pending' });
    setSubmitted(true);
    setIsSubmitting(false);
    toast.success('KYC submitted! You\'ll be notified within 24 hours.');
  };

  const status = user?.kycStatus;

  return (
    <PortalLayout type="lender">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">KYC Verification</h1>
          <p className="text-slate-500 mt-1">Required to list products. Your data is encrypted and secure.</p>
        </div>

        {/* Status card */}
        <div className={`card p-5 mb-8 flex items-center gap-4 ${
          status === 'approved' ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20' :
          status === 'pending' ? 'border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20' :
          status === 'rejected' ? 'border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20' :
          'border-slate-200 dark:border-slate-700'
        }`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            status === 'approved' ? 'bg-emerald-100 dark:bg-emerald-900' :
            status === 'pending' ? 'bg-amber-100 dark:bg-amber-900' :
            status === 'rejected' ? 'bg-red-100 dark:bg-red-900' :
            'bg-slate-100 dark:bg-slate-800'
          }`}>
            {status === 'approved' ? <CheckCircle className="w-6 h-6 text-emerald-600" /> :
             status === 'pending' ? <Clock className="w-6 h-6 text-amber-600" /> :
             status === 'rejected' ? <AlertCircle className="w-6 h-6 text-red-600" /> :
             <ShieldCheck className="w-6 h-6 text-slate-400" />}
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">
              {status === 'approved' ? '✅ KYC Approved' :
               status === 'pending' ? '⏳ Under Review' :
               status === 'rejected' ? '❌ KYC Rejected' :
               'KYC Not Submitted'}
            </p>
            <p className="text-sm text-slate-500">
              {status === 'approved' ? 'You can now list products on RentEverything.' :
               status === 'pending' ? 'Your documents are being reviewed. Usually takes 24-48 hours.' :
               status === 'rejected' ? 'Please resubmit with clearer documents.' :
               'Complete KYC to start listing products.'}
            </p>
          </div>
        </div>

        {status !== 'approved' && (
          <>
            {/* Progress */}
            <div className="flex items-center justify-between mb-8">
              {['Upload Docs', 'Admin Review', 'Approved'].map((step, i) => (
                <React.Fragment key={step}>
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      (submitted && i === 0) || i < (submitted ? 1 : 0) ? 'bg-emerald-500 text-white' :
                      submitted && i === 1 ? 'bg-amber-400 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                    }`}>{i + 1}</div>
                    <span className="text-xs text-slate-500 text-center">{step}</span>
                  </div>
                  {i < 2 && <div className={`flex-1 h-0.5 mx-2 transition-all ${submitted && i === 0 ? 'bg-emerald-300' : 'bg-slate-200 dark:bg-slate-700'}`} />}
                </React.Fragment>
              ))}
            </div>

            {/* Document uploads */}
            {!submitted && (
              <div className="space-y-4 mb-6">
                {DOCS.map(({ key, label, icon: Icon, desc }) => (
                  <div key={key} className="card p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white text-sm">{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                      {uploads[key] && <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />}
                    </div>
                    {uploads[key] ? (
                      <div className="relative">
                        <img src={uploads[key]} alt={label} className="w-full h-32 object-cover rounded-xl" />
                        <button
                          onClick={() => setUploads(p => { const n = { ...p }; delete n[key]; return n; })}
                          className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
                        >×</button>
                      </div>
                    ) : (
                      <label className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500">Click to upload</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleUpload(key)} />
                      </label>
                    )}
                  </div>
                ))}
              </div>
            )}

            {!submitted && (
              <button onClick={handleSubmit} disabled={isSubmitting || Object.keys(uploads).length < 4} className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base">
                {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : <><ShieldCheck className="w-4 h-4" /> Submit KYC Documents</>}
              </button>
            )}

            <p className="text-xs text-slate-400 text-center mt-4">🔒 Your documents are AES-256 encrypted and never shared with third parties.</p>
          </>
        )}
      </div>
    </PortalLayout>
  );
}
