'use client';

// TODO: replace with Auth.js session in Phase 6
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../../context/AuthContext';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../components/ui/Toast';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { 
  FaSignInAlt, 
  FaEnvelope, 
  FaShieldAlt, 
  FaArrowLeft, 
  FaDatabase, 
  FaHandSparkles, 
  FaCheckCircle, 
  FaUser, 
  FaCog, 
  FaLaptop 
} from 'react-icons/fa';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login } = useAuth();
  const { setActiveTab } = useAppState();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const success = await login(data.email);
      if (success) {
        toast.success('Successfully logged in!', 'Welcome Back');
        if (data.email.toLowerCase() === 'admin@mystore.com') {
          setActiveTab('dashboard');
        } else {
          setActiveTab('shop');
        }
      } else {
        toast.error('No account matched this email in memory.', 'Auth Failed');
      }
    } catch (err) {
      console.error(err);
      toast.error('An unexpected login error occurred.', 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex bg-neutral-50 font-sans select-none animate-fade-in">
      
      {/* Left side: Premium Branding Column (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-neutral-950 text-white overflow-hidden flex-col justify-between p-12 border-r border-neutral-800">
        
        {/* Subtle Decorative Grid Pattern & Glowing Orbs */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(to_right,#4f4f4f_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-500/20 rounded-full filter blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-[120px] mix-blend-screen" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20">
            <FaDatabase className="h-5 w-5" />
          </div>
          <div>
            <span className="text-sm font-black tracking-widest uppercase block">
              DATA<span className="text-primary-400">BRIDGE</span>
            </span>
            <span className="text-[9px] font-mono font-bold text-neutral-400 tracking-wider">SYNC ENGINE v2.4</span>
          </div>
        </div>

        {/* Center Typography Quote */}
        <div className="relative z-10 max-w-md space-y-5 my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-[10px] font-mono tracking-wider uppercase">
            <FaHandSparkles className="h-3.5 w-3.5 text-primary-400" />
            <span>Developer Sandbox Protocol</span>
          </div>
          
          <h1 className="text-3xl font-black tracking-tight leading-tight lg:text-4xl text-neutral-100">
            Bidirectional real-time inventory synchronization.
          </h1>
          
          <p className="text-xs text-neutral-400 leading-relaxed font-semibold">
            Seamlessly coordinate catalogs, track synchronized Excel data metrics, control security credentials, and manage live sandboxed transactions across distributed nodes.
          </p>
        </div>

        {/* Footer info stamp */}
        <div className="relative z-10 flex items-center justify-between text-[10px] text-neutral-500 font-mono border-t border-neutral-900 pt-6">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            SECURE PORT ACTIVE
          </span>
          <span>MEMSHARE SECURED</span>
        </div>
      </div>

      {/* Right side: Clean & Professional Card-based Form Column */}
      <div className="w-full lg:w-[55%] flex flex-col justify-between p-6 sm:p-12 md:p-16 bg-white min-h-screen">
        
        {/* Top Header Row */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveTab('shop')}
            className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 hover:text-neutral-800 transition-colors group cursor-pointer"
          >
            <FaArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform text-neutral-400" />
            <span>Back to Marketplace</span>
          </button>
        </div>

        {/* Centered Form Area */}
        <div className="my-auto max-w-md w-full mx-auto space-y-8 py-8">
          
          {/* Section Titles */}
          <div className="space-y-2.5">
            <div className="inline-flex p-3 bg-neutral-50 rounded-2xl text-neutral-800 border border-neutral-200 shadow-xs mb-1">
              <FaSignInAlt className="h-5 w-5" />
            </div>
            
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight">
              Sign In to Sandbox
            </h2>
            
            <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
              Enter your credentials to manage active cart networks, verify receipts, and coordinate synchronized workbook databases.
            </p>
          </div>

          {/* Form Action */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <Input
                label="Registered Corporate Email"
                placeholder="e.g., admin@mystore.com"
                type="email"
                error={errors.email?.message}
                disabled={loading}
                leftIcon={<FaEnvelope className="h-4.5 w-4.5 text-neutral-400" />}
                className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
                {...registerField('email')}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-mono text-xs font-bold tracking-wider uppercase py-3.5 rounded-xl shadow-lg shadow-primary-500/10 cursor-pointer"
              isLoading={loading}
            >
              Authorize Session
            </Button>
          </form>

          {/* Quick-Access Sandbox Profiles */}
          <div className="pt-6 border-t border-neutral-100 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-bold text-neutral-400 flex items-center gap-1.5 uppercase tracking-wider font-mono">
                <FaShieldAlt className="h-4 w-4 text-emerald-600" />
                <span>Preconfigured profiles</span>
              </h3>
              <span className="text-[9px] font-mono font-bold bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-md border border-neutral-200">
                1-CLICK LOGIN
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              <button
                type="button"
                onClick={() => {
                  if (loading) return;
                  onSubmit({ email: 'admin@mystore.com' });
                }}
                className="p-4 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-xl transition-all text-left flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div className="p-1.5 bg-neutral-200 group-hover:bg-primary-100 group-hover:text-primary-700 rounded-lg text-neutral-600 transition-colors">
                    <FaCog className="h-4 w-4" />
                  </div>
                  <span className="text-[8px] font-mono font-bold uppercase text-neutral-400 border border-neutral-200 px-1.5 py-0.5 rounded bg-white">
                    Root
                  </span>
                </div>
                <div>
                  <span className="text-xs font-black text-neutral-800 block">Administrator</span>
                  <span className="text-[10px] text-neutral-400 font-mono font-semibold block mt-0.5">admin@mystore.com</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (loading) return;
                  onSubmit({ email: 'sarah.c@cyberdyne.com' });
                }}
                className="p-4 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-xl transition-all text-left flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div className="p-1.5 bg-neutral-200 group-hover:bg-emerald-100 group-hover:text-emerald-700 rounded-lg text-neutral-600 transition-colors">
                    <FaUser className="h-4 w-4" />
                  </div>
                  <span className="text-[8px] font-mono font-bold uppercase text-neutral-400 border border-neutral-200 px-1.5 py-0.5 rounded bg-white">
                    Client
                  </span>
                </div>
                <div>
                  <span className="text-xs font-black text-neutral-800 block">Sarah Connor</span>
                  <span className="text-[10px] text-neutral-400 font-mono font-semibold block mt-0.5">sarah.c@cyberdyne.com</span>
                </div>
              </button>

            </div>
          </div>

        </div>

        {/* Bottom Switcher */}
        <div className="text-center pt-6 border-t border-neutral-100 max-w-md w-full mx-auto">
          <p className="text-xs text-neutral-500 font-semibold">
            Need sandbox access credentials?{' '}
            <button
              onClick={() => setActiveTab('register')}
              className="text-primary-600 hover:text-primary-700 font-black underline cursor-pointer hover:no-underline transition-all"
            >
              Create Account
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
