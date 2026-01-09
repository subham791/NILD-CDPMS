"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hospital, User, Lock, ArrowLeft, ChevronRight, Info, ShieldCheck } from 'lucide-react';
import ThreeScene from '../../components/ThreeScene';
import Link from 'next/link';


interface LoginPageProps {
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack }) => {
  const [role, setRole] = useState('Doctor');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6 bg-slate-50 relative overflow-hidden">
      <ThreeScene />
      
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-6 left-6 md:top-10 md:left-10 z-20"
      >
        <Link
          href="/"
          className="flex items-center gap-3 text-slate-500 hover:text-blue-700 transition-all font-bold group"
        >
          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-all">
            <ArrowLeft size={18} />
          </div>
          <span className="hidden sm:block">Back to Home</span>
        </Link>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-4xl shadow-2xl overflow-hidden relative z-10 border border-slate-100 min-h-162.5"
      >
        {/* Left Side - Visual - Column Span 5 */}
        <div className="hidden lg:flex lg:col-span-5 bg-blue-700 p-12 text-white flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white/20 backdrop-blur-xl w-16 h-16 rounded-2xl flex items-center justify-center mb-10 border border-white/30"
            >
              <Hospital size={36} />
            </motion.div>
            <h2 className="text-4xl font-black mb-6 leading-tight">Institutional <br/>Access Portal</h2>
            <p className="text-blue-100/80 leading-relaxed text-lg font-medium">Secure authentication gateway for medical specialists and clinical administrators of NILD Kolkata.</p>
          </div>
          
          <div className="relative z-10 space-y-6">
            <div className="p-6 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
              <div className="flex gap-5 items-start">
                <div className="p-3 bg-blue-400/30 rounded-2xl text-white">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1 uppercase tracking-widest">Security Protocol</p>
                  <p className="text-xs text-blue-100/70 leading-relaxed">Multi-factor authentication is active. All terminal sessions are encrypted and audited for compliance.</p>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-blue-300 font-bold uppercase tracking-[0.3em] text-center">Protected by CDPMS Infrastructure</p>
          </div>

          {/* Decorative Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] opacity-50" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-900 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px] opacity-40" />
        </div>

        {/* Right Side - Form - Column Span 7 */}
        <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-12 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block p-3 rounded-2xl bg-blue-50 text-blue-700 mb-6 lg:hidden"
            >
              <Hospital size={32} />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-black text-slate-900 mb-4"
            >
              Institutional Login
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 font-medium text-lg"
            >
              Welcome back. Please select your role to proceed.
            </motion.p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-3">
              <label className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Access Identity</label>
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-3xl">
                {['Doctor', 'Staff', 'Admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-3 text-xs font-black rounded-2xl transition-all ${
                      role === r 
                        ? 'bg-white text-blue-700 shadow-md scale-[1.02]' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <User size={20} />
                  </div>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 pl-14 pr-6 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none text-slate-800 font-medium placeholder:text-slate-300"
                    placeholder="Employee ID / UPID"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input 
                    type="password" 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 pl-14 pr-6 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none text-slate-800 font-medium placeholder:text-slate-300"
                    placeholder="Security Credential"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input type="checkbox" className="peer w-5 h-5 opacity-0 absolute" />
                  <div className="w-5 h-5 border-2 border-slate-200 rounded-lg peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-sm scale-0 peer-checked:scale-100 transition-transform" />
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-500 group-hover:text-slate-800 transition-colors">Trust device</span>
              </label>
              <a href="#" className="text-xs font-bold text-blue-700 hover:underline">Forgot Access?</a>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white font-black py-5 rounded-3xl transition-all shadow-xl shadow-blue-700/20 flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"
                  />
                ) : (
                  <motion.div 
                    key="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3"
                  >
                    Authenticate Securely
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </form>

          <div className="mt-12 text-center lg:text-left flex flex-col sm:flex-row items-center gap-4 text-slate-400">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <Info size={18} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
              Security Notice: Unauthorized access attempts are flagged and reported to IT Governance.
            </p>
          </div>
        </div>
      </motion.div>
      
      {/* Background Subtle Label */}
      <div className="absolute bottom-10 w-full text-slate-300 text-[10px] tracking-[0.5em] uppercase font-black text-center px-4 select-none">
        National Institute for Locomotor Disabilities - CDPMS Secure Gateway
      </div>
    </div>
  );
};

export default LoginPage;
