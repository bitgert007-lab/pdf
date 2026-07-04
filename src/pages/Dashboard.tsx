import React from 'react';
import { useAuth } from '../lib/AuthContext';
import { Activity } from 'lucide-react';
import { Link } from 'react-router';

export const Dashboard: React.FC = () => {
  const { profile, user, loading } = useAuth();

  if (loading) return <div className="py-20 text-center">Loading...</div>;
  if (!user || !profile) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Sign in required</h2>
        <p className="text-gray-500">Please sign in to view your dashboard.</p>
        <Link to="/" className="text-blue-600 underline">Return home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Profile Card */}
        <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm col-span-1 md:col-span-2 flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-xl font-bold text-indigo-700">
            {profile.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{profile.email}</h2>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">Member since {new Date().getFullYear()}</p>
          </div>
        </div>

        {/* Usage Card */}
        <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="text-indigo-600 w-4 h-4" />
            <h3 className="font-bold text-sm text-slate-900">Account Type</h3>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-slate-900">Free</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">/ Unlimited</span>
          </div>
        </div>
      </div>
    </div>
  );
};
