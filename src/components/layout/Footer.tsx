import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Globe, AtSign, Code, Share2, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const socialIcons = [Globe, AtSign, Code, Share2];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">Rent<span className="text-emerald-400">Everything</span></span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              India's premium peer-to-peer rental marketplace. Rent anything you need, earn from what you own.
            </p>
            <div className="flex items-center gap-3">
              {socialIcons.map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              {['Browse Items', 'Become a Lender', 'How it Works', 'Pricing', 'Mobile App'].map(item => (
                <li key={item}><a href="#" className="hover:text-emerald-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Careers', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Press', href: '#' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.label}><Link to={item.href} className="hover:text-emerald-400 transition-colors">{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-emerald-400 shrink-0" /> hello@renteverything.in</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-400 shrink-0" /> +91 98765 43210</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> Koramangala, Bengaluru, Karnataka 560034</li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-2">Get the app</p>
              <div className="flex gap-2">
                <a href="#" className="flex-1 bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 text-xs text-center transition-colors">App Store</a>
                <a href="#" className="flex-1 bg-slate-800 hover:bg-slate-700 rounded-lg px-3 py-2 text-xs text-center transition-colors">Play Store</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2024 RentEverything Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-emerald-400 transition-colors">Terms of Service</Link>
            <a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
