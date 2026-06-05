'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, GraduationCap, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { loginAdmin, resetPassword } from '@/lib/auth';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await loginAdmin(email, password);
      toast.success('Login successful!');
      router.push('/admin');
    } catch (err: any) {
      toast.error(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await resetPassword(resetEmail);
      toast.success('Password reset email sent!');
      setShowReset(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to send reset email');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6">
            <ArrowLeft size={16} /> Back to Website
          </Link>
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-school-navy">Admin Login</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to manage your school website</p>
        </div>

        {!showReset ? (
          <form onSubmit={handleLogin} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10" placeholder="admin@school.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPassword ? 'text' : 'password'} required value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
            <button type="button" onClick={() => setShowReset(true)}
              className="w-full text-center text-sm text-primary-600 hover:text-primary-700">
              Forgot Password?
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-5">
            <h3 className="text-lg font-semibold text-school-navy">Reset Password</h3>
            <p className="text-sm text-gray-500">Enter your email to receive a reset link.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input type="email" required value={resetEmail} onChange={(e) => setResetEmail(e.target.value)}
                className="input-field" placeholder="admin@school.com" />
            </div>
            <button type="submit" className="btn-primary w-full">Send Reset Link</button>
            <button type="button" onClick={() => setShowReset(false)}
              className="w-full text-center text-sm text-primary-600 hover:text-primary-700">
              Back to Login
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
