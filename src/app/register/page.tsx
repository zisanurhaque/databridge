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
  FaUserPlus, 
  FaEnvelope, 
  FaUser, 
  FaArrowLeft, 
  FaDatabase, 
  FaShieldAlt, 
  FaHandSparkles,
  FaAward,
  FaCheckCircle
} from 'react-icons/fa';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const { register: authRegister } = useAuth();
  const { setActiveTab } = useAppState();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    try {
      const success = await authRegister(data.name, data.email);
      if (success) {
        toast.success(`Welcome aboard, ${data.name}!`, 'Registration Success');
        setActiveTab('shop');
      } else {
        toast.error('An account with this email already exists.', 'Conflict Error');
      }
    } catch (err) {
      console.error(err);
      toast.error('An unexpected error occurred during signup.', 'Error');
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
            <span>Fulfillment Portal Access</span>
          </div>
          
          <h1 className="text-3xl font-black tracking-tight leading-tight lg:text-4xl text-neutral-100">
            Register your unique portal authorization.
          </h1>
          
          <p className="text-xs text-neutral-400 leading-relaxed font-semibold">
            Join our unified sandbox platform to process simulated cart acquisitions, generate verified order invoices, and log secure customer delivery records.
          </p>
        </div>

        {/* Footer info stamp */}
        <div className="relative z-10 flex items-center justify-between text-[10px] text-neutral-500 font-mono border-t border-neutral-900 pt-6">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            PORTAL SECURITY READY
          </span>
          <span>SANDBOX CODES ENFORCED</span>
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
              <FaUserPlus className="h-5 w-5" />
            </div>
            
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight">
              Create Customer Account
            </h2>
            
            <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
              Register now with a name and email to access active cart systems, dynamic fulfillment checkout portals, and receipt trackers.
            </p>
          </div>

          {/* Form Action */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-4">
              <Input
                label="Your Registered Name"
                placeholder="e.g., Sarah Connor"
                error={errors.name?.message}
                disabled={loading}
                leftIcon={<FaUser className="h-4.5 w-4.5 text-neutral-400" />}
                className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
                {...registerField('name')}
              />

              <Input
                label="Registered Corporate Email"
                placeholder="e.g., sarah.c@cyberdyne.com"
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
              Register & Sign In
            </Button>
          </form>

          {/* Sandbox Role Alert Notice */}
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-2xl flex items-start gap-3.5 text-xs text-neutral-600 leading-relaxed">
            <FaShieldAlt className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-extrabold text-neutral-800 block">Default Role Configuration</span>
              <p className="text-[11px] text-neutral-500 font-medium">
                By default, your registered sandbox account will automatically be granted the <span className="font-mono font-bold text-primary-600 bg-primary-50 px-1 rounded border border-primary-100">customer</span> authorization. This gives you instant checkout capabilities.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Switcher */}
        <div className="text-center pt-6 border-t border-neutral-100 max-w-md w-full mx-auto">
          <p className="text-xs text-neutral-500 font-semibold">
            Already have an active account?{' '}
            <button
              onClick={() => setActiveTab('login')}
              className="text-primary-600 hover:text-primary-700 font-black underline cursor-pointer hover:no-underline transition-all"
            >
              Sign In Instead
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
