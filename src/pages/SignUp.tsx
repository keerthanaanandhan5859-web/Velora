import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scissors, User, Briefcase, Mail, Lock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

export default function SignUp() {
  const [role, setRole] = useState<'customer' | 'professional'>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, updateUserProfile } = useStore();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate sign up
    setTimeout(() => {
      setIsLoading(false);
      updateUserProfile({ email, name: name || email.split('@')[0] });
      login();
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-xl border border-slate-100 overflow-hidden"
        >
          <div className="p-8 text-center bg-slate-50 border-b border-slate-100 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-100/50 to-pink-50/50" />
            <div className="relative z-10 flex justify-center mb-4">
              <div className="w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-200">
                <Scissors className="h-6 w-6 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 relative z-10">Join GlowUp</h2>
            <p className="text-slate-500 text-sm mt-2 relative z-10">Create your account to get started</p>
          </div>

          <div className="p-8">
            <div className="flex bg-slate-100 p-1 rounded-2xl mb-8 relative">
               <button 
                 type="button"
                 onClick={() => setRole('customer')}
                 className={cn(
                   "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all relative z-10",
                   role === 'customer' ? "text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
                 )}
               >
                 <User className="w-4 h-4" /> Customer
               </button>
               <button 
                 type="button"
                 onClick={() => setRole('professional')}
                 className={cn(
                   "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all relative z-10",
                   role === 'professional' ? "text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
                 )}
               >
                 <Briefcase className="w-4 h-4" /> Professional
               </button>
               
               {/* Animated Background Selector */}
               <motion.div 
                 initial={false}
                 animate={{ 
                   x: role === 'customer' ? 0 : '100%' 
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
                 className="absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm border border-slate-200 z-0"
               />
            </div>

            <form onSubmit={handleSignUp} className="space-y-5">
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <User className="h-5 w-5 text-slate-400" />
                   </div>
                   <input 
                     type="text" 
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                     required 
                     className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none" 
                     placeholder="John Doe" 
                   />
                 </div>
               </div>

               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <Mail className="h-5 w-5 text-slate-400" />
                   </div>
                   <input 
                     type="email" 
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     required 
                     className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none" 
                     placeholder={role === 'customer' ? "user@example.com" : "pro@glowup.com"} 
                   />
                 </div>
               </div>
               
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <Lock className="h-5 w-5 text-slate-400" />
                   </div>
                   <input 
                     type="password" 
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     required 
                     className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none" 
                     placeholder="••••••••" 
                   />
                 </div>
               </div>

               <button 
                 type="submit" 
                 disabled={isLoading}
                 className="w-full bg-violet-600 text-white font-bold py-4 rounded-xl hover:bg-violet-700 transition flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
               >
                 {isLoading ? (
                   <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                 ) : (
                   <>Sign Up <ArrowRight className="w-5 h-5" /></>
                 )}
               </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-violet-600 hover:text-violet-700">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
