import React from 'react';
import { motion } from 'framer-motion';
import { Package, Target, Heart, Zap } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">
            We're building a <span className="gradient-text">circular economy</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            RentEverything was founded in 2023 with a simple belief: access is better than ownership. We connect people who need things with people who have them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[
            { icon: Target, title: 'Our Mission', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950', desc: 'To make every product accessible to everyone, everywhere in India — at a fraction of the cost of buying new.' },
            { icon: Heart, title: 'Our Values', color: 'text-red-500 bg-red-50 dark:bg-red-950', desc: 'Trust, transparency, and sustainability. We believe in building communities where sharing is the norm, not the exception.' },
            { icon: Zap, title: 'Our Impact', color: 'text-amber-500 bg-amber-50 dark:bg-amber-950', desc: '50,000+ items rented. 2,400+ tons of CO₂ saved. ₹8Cr+ in extra income generated for everyday Indians.' },
            { icon: Package, title: 'Our Products', color: 'text-blue-500 bg-blue-50 dark:bg-blue-950', desc: 'From camera lenses to camping tents, motorcycles to MacBooks — if you can own it, you can rent it on our platform.' },
          ].map(({ icon: Icon, title, color, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-6 card-hover">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
              <p className="text-slate-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">The Team</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {['Ankit Founder', 'Priya CTO', 'Ravi Design', 'Neha Growth'].map((name, i) => (
              <motion.div key={name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} alt={name} className="w-20 h-20 rounded-full mx-auto mb-3 bg-emerald-100" />
                <p className="font-semibold text-slate-900 dark:text-white text-sm">{name.split(' ')[0]}</p>
                <p className="text-xs text-slate-500">{name.split(' ')[1]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
