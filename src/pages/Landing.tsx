import React from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { FileText, Layers, SplitSquareHorizontal, FileImage, Image as ImageIcon, Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { signInWithGoogle } from '../lib/firebase';

const features = [
  {
    title: 'Merge PDFs',
    description: 'Combine multiple PDFs into a single, unified document in seconds.',
    icon: <Layers className="w-6 h-6 text-indigo-600" />,
    color: 'bg-indigo-50 border-indigo-100',
  },
  {
    title: 'Split Documents',
    description: 'Extract pages or split a large PDF into smaller, manageable files.',
    icon: <SplitSquareHorizontal className="w-6 h-6 text-emerald-600" />,
    color: 'bg-emerald-50 border-emerald-100',
  },
  {
    title: 'Convert to Images',
    description: 'Transform every page of your PDF into high-quality JPEG or PNG images.',
    icon: <FileImage className="w-6 h-6 text-amber-600" />,
    color: 'bg-amber-50 border-amber-100',
  },
  {
    title: 'Images to PDF',
    description: 'Create a PDF portfolio by combining multiple images into one file.',
    icon: <ImageIcon className="w-6 h-6 text-rose-600" />,
    color: 'bg-rose-50 border-rose-100',
  },
];

export const Landing: React.FC = () => {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">PDFMaster</span>
          </div>
          <div className="flex items-center gap-4">
            {!loading && (
              user ? (
                <Link 
                  to="/app"
                  className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors"
                >
                  Go to App
                </Link>
              ) : (
                <>
                  <button 
                    onClick={signInWithGoogle}
                    className="text-slate-600 hover:text-slate-900 font-medium text-sm px-4"
                  >
                    Log In
                  </button>
                  <button 
                    onClick={signInWithGoogle}
                    className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors"
                  >
                    Get Started Free
                  </button>
                </>
              )
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-indigo-50 to-white -z-10" />
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Next-Gen Document Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              Master your documents <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">in seconds.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Merge, split, and convert your PDFs and images entirely in your browser. 
              No software to install. Secure, blazing fast, and designed for professionals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to={user ? "/app" : "/"}
                onClick={!user ? signInWithGoogle : undefined}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-slate-800 transition-all shadow-xl hover:shadow-slate-900/20"
              >
                {user ? 'Open Workspace' : 'Start Processing Free'}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500" />
                Private & Secure
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                Lightning Fast
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need, right here.</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our powerful suite of tools handles all your document processing needs without ever sending your sensitive files to a remote server.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl p-10 md:p-16 text-center text-white relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to streamline your workflow?</h2>
            <p className="text-slate-300 mb-10 max-w-xl mx-auto text-lg">Join thousands of professionals who trust PDFMaster for their daily document processing needs. Get started for free today.</p>
            <button 
              onClick={!user ? signInWithGoogle : undefined}
              className="bg-white text-slate-900 px-8 py-4 rounded-xl text-base font-bold hover:bg-slate-100 transition-colors"
            >
              <Link to={user ? "/app" : "/"}>
                {user ? 'Go to Workspace' : 'Create Free Account'}
              </Link>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-900 rounded-md flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-slate-900">PDFMaster</span>
          </div>
          <div className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} PDFMaster. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
