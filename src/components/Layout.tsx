import React from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { useAuth } from '../lib/AuthContext';
import { signInWithGoogle, logout } from '../lib/firebase';
import { FileText, LogOut, ShieldAlert, File, Activity } from 'lucide-react';

export const Layout: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  return (
    <div className="h-screen bg-slate-50 flex overflow-hidden font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">PDFMaster</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 pb-2">Workspace</div>
          <Link 
            to="/app" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${location.pathname === '/app' || location.pathname.startsWith('/tools') ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <File className="w-4 h-4" />
            All Tools
          </Link>
          {user && (
            <Link 
              to="/dashboard" 
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${location.pathname === '/dashboard' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Activity className="w-4 h-4" />
              My Dashboard
            </Link>
          )}

          {user && profile?.role === 'admin' && (
            <>
              <div className="pt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 pb-2">Administrative</div>
              <Link 
                to="/admin" 
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${location.pathname === '/admin' ? 'bg-amber-50 text-amber-700 border border-amber-100 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <ShieldAlert className="w-4 h-4" />
                Admin Panel
              </Link>
            </>
          )}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-100">
          {!user && (
            <button 
              onClick={signInWithGoogle}
              className="w-full bg-indigo-600 text-white py-2 rounded text-sm font-bold hover:bg-indigo-700 transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div className="relative w-96 hidden md:block">
            {/* Search Placeholder */}
          </div>
          <div className="flex items-center gap-6 ml-auto">
            {loading ? (
              <div className="h-8 w-24 bg-slate-100 animate-pulse rounded-md"></div>
            ) : user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold leading-tight">{profile?.email?.split('@')[0] || 'User'}</p>
                </div>
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold shrink-0">
                  {profile?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <button 
                  onClick={logout}
                  className="ml-2 text-slate-400 hover:text-slate-600"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : null}
          </div>
        </header>

        {/* Content Grid */}
        <div className="flex-1 p-8 overflow-y-auto bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
