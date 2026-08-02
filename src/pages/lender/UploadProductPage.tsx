import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, X, ImagePlus, MapPin, Package, Tag, DollarSign, Info, Loader2, CheckCircle } from 'lucide-react';
import { CATEGORIES } from '../../lib/mockData';
import PortalLayout from '../../components/layout/PortalLayout';
import toast from 'react-hot-toast';

const CONDITIONS = ['new', 'like_new', 'good', 'fair'];

export default function UploadProductPage() {
  const [form, setForm] = useState({
    name: '', category: '', description: '', rentalPrice: '',
    rentalPeriod: 'day', securityDeposit: '', location: '',
    condition: 'good', deliveryAvailable: false, pickupAvailable: true,
  });
  const [images, setImages] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    processImages(files);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processImages(Array.from(e.target.files));
  };

  const processImages = (files: File[]) => {
    files.slice(0, 5 - images.length).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = e => {
        if (e.target?.result) setImages(prev => [...prev, e.target!.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) { toast.error('Please add at least one image'); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsLoading(false);
    setSubmitted(true);
    toast.success('Product submitted for review!');
    setTimeout(() => navigate('/lender/products'), 2000);
  };

  if (submitted) {
    return (
      <PortalLayout type="lender">
        <div className="max-w-lg mx-auto text-center py-24">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Product Submitted!</h2>
            <p className="text-slate-500">Your listing is under review. You'll be notified within 24 hours.</p>
          </motion.div>
        </div>
      </PortalLayout>
    );
  }

  return (
    <PortalLayout type="lender">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">List a Product</h1>
          <p className="text-slate-500 mt-1">Fill in the details to start earning from your item.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Images */}
          <div className="card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <ImagePlus className="w-5 h-5 text-emerald-500" /> Product Photos
            </h2>
            <div
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleImageDrop}
              onClick={() => images.length < 5 && fileRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${isDragging ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : 'border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700'}`}
            >
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Drop images here or click to upload</p>
              <p className="text-xs text-slate-400 mt-1">Max 5 images, PNG/JPG up to 5MB each</p>
              <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImageSelect} />
            </div>
            {images.length > 0 && (
              <div className="flex gap-3 mt-4 flex-wrap">
                {images.map((src, i) => (
                  <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden group">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                    {i === 0 && <span className="absolute bottom-1 left-1 text-xs bg-emerald-500 text-white px-1.5 py-0.5 rounded-md font-medium">Cover</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-emerald-500" /> Basic Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="label">Product Name *</label>
                <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. Sony A7 III Camera" className="input" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Category *</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} required className="input">
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.icon} {c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Condition *</label>
                  <select value={form.condition} onChange={e => setForm(f => ({ ...f, condition: e.target.value }))} className="input">
                    {CONDITIONS.map(c => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Description *</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  required rows={4}
                  placeholder="Describe your item, what's included, any special conditions..."
                  className="input resize-none"
                />
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5 text-emerald-500" /> Pricing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Rental Price (₹) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                  <input type="number" value={form.rentalPrice} onChange={e => setForm(f => ({ ...f, rentalPrice: e.target.value }))} required min="1" placeholder="500" className="input pl-8" />
                </div>
              </div>
              <div>
                <label className="label">Per</label>
                <select value={form.rentalPeriod} onChange={e => setForm(f => ({ ...f, rentalPeriod: e.target.value }))} className="input">
                  {['hour', 'day', 'week', 'month'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Security Deposit (₹) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                  <input type="number" value={form.securityDeposit} onChange={e => setForm(f => ({ ...f, securityDeposit: e.target.value }))} required min="0" placeholder="2000" className="input pl-8" />
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 mt-4 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl">
              <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
              <p className="text-xs text-blue-700 dark:text-blue-300">Platform fee of 5% applies on each rental. Security deposits are held in escrow until return.</p>
            </div>
          </div>

          {/* Location & Delivery */}
          <div className="card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-500" /> Location & Pickup
            </h2>
            <div className="space-y-4">
              <div>
                <label className="label">Location *</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} required placeholder="e.g. Koramangala, Bengaluru" className="input pl-10" />
                </div>
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.pickupAvailable} onChange={e => setForm(f => ({ ...f, pickupAvailable: e.target.checked }))} className="w-4 h-4 accent-emerald-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Pickup Available</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.deliveryAvailable} onChange={e => setForm(f => ({ ...f, deliveryAvailable: e.target.checked }))} className="w-4 h-4 accent-emerald-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Delivery Available</span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button type="button" onClick={() => navigate('/lender/products')} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1 flex items-center justify-center gap-2 py-4">
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : <><Upload className="w-4 h-4" /> Submit for Review</>}
            </button>
          </div>
        </form>
      </div>
    </PortalLayout>
  );
}
