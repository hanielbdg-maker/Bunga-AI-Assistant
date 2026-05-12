/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider, useAuth } from '@/src/components/AuthProvider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from 'sonner';
import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  Map as MapIcon, 
  Wallet, 
  MessageSquare, 
  LogOut, 
  Menu,
  ChevronRight,
  User as UserIcon,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

// Views (to be implemented)
import DashboardView from '@/src/views/DashboardView';
import ScheduleView from '@/src/views/ScheduleView';
import ItineraryView from '@/src/views/ItineraryView';
import ExpenseView from '@/src/views/ExpenseView';
import AssistantView from '@/src/views/AssistantView';

function AppContent() {
  const { user, login, logout, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <div className="text-[10px] font-black tracking-[0.5em] text-zinc-400 uppercase animate-pulse">Initializing Astra</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-zinc-50 p-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm flex flex-col items-center relative z-10"
        >
          <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-200 mb-10">
            <LayoutDashboard className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-zinc-900 mb-2">ASTRA</h1>
          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.3em] mb-12 text-center">Executive Intelligence Hub</p>
          
          <div className="w-full bg-white p-8 rounded-[2rem] border-2 border-zinc-200 shadow-xl shadow-zinc-200/50 flex flex-col gap-6">
            <p className="text-sm font-medium text-zinc-600 text-center leading-relaxed">
              Authenticate via Secure Channel to access your administrative core.
            </p>
            <Button onClick={login} className="w-full h-14 bg-primary text-white hover:bg-indigo-700 rounded-2xl shadow-lg shadow-indigo-100 font-black uppercase text-[11px] tracking-widest transition-all hover:-translate-y-1">
              Sign In with Google
            </Button>
          </div>
          
          <footer className="mt-12 text-[10px] font-mono text-zinc-400 uppercase tracking-tighter">
            Build 2.4.0 • Encrypted Connection Required
          </footer>
        </motion.div>

        {/* Decorative Bento Elements */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-emerald-50 rounded-full blur-3xl opacity-50" />
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assistant', label: 'Assistant', icon: MessageSquare },
    { id: 'itinerary', label: 'Itineraries', icon: MapIcon },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-50 text-zinc-900 font-sans">
      {/* Sidebar */}
      <aside className={cn(
        "relative flex h-full flex-col border-r-2 border-zinc-200/50 bg-white transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] z-30 shadow-sm",
        sidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="flex h-24 items-center px-8">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                <ChevronRight className="w-5 h-5 text-white" />
             </div>
             {sidebarOpen && <span className="text-lg font-black tracking-tighter">ASTRA</span>}
          </div>
        </div>

        <ScrollArea className="flex-1 px-4">
          <nav className="space-y-2 py-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "group flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-[11px] font-black uppercase tracking-widest transition-all duration-200",
                  activeTab === item.id 
                    ? "bg-primary text-white shadow-lg shadow-indigo-100" 
                    : "text-zinc-400 hover:bg-zinc-50 hover:text-zinc-600"
                )}
              >
                <item.icon className={cn("h-5 w-5 shrink-0 transition-transform group-hover:scale-110", activeTab === item.id ? "text-white" : "text-zinc-300")} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </ScrollArea>

        <div className="p-6">
          <div className="bg-zinc-50 rounded-3xl p-4 border border-zinc-100">
            <div className="flex items-center gap-3 overflow-hidden">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-white shadow-sm">
                  <img src={user.photoURL || ''} alt="User" referrerPolicy="no-referrer" />
                </div>
                {sidebarOpen && (
                  <div className="flex flex-1 flex-col overflow-hidden">
                    <span className="truncate text-xs font-bold text-zinc-900 leading-none">{user.displayName}</span>
                    <span className="truncate text-[9px] text-zinc-400 mt-1 uppercase font-black tracking-tighter">Active Protocol</span>
                  </div>
                )}
            </div>
            {sidebarOpen && (
              <div className="mt-4 flex gap-2">
                 <Button onClick={logout} variant="ghost" className="flex-1 h-8 text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                    Disconnect
                 </Button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden relative">
        <header className="flex h-16 items-center justify-between border-b border-zinc-200/30 px-8 bg-zinc-50/50 backdrop-blur-xl absolute top-0 left-0 right-0 z-20">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)} 
              className="w-10 h-10 border-2 border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary transition-all duration-300"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="h-4 w-px bg-zinc-200" />
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="w-10 h-10 text-zinc-400 hover:text-primary relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-zinc-50" />
            </Button>
            <div className="h-4 w-px bg-zinc-200" />
            <Button variant="ghost" className="gap-3 text-zinc-400 font-bold uppercase text-[9px] tracking-widest h-10 px-4 rounded-xl hover:text-zinc-900 transition-colors">
              <UserIcon className="h-4 w-4" />
              System Profile
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-10 mt-16 scroll-smooth">
          <div className="mx-auto max-w-7xl h-full">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'assistant' && <AssistantView />}
            {activeTab === 'itinerary' && <ItineraryView />}
            {activeTab === 'schedule' && <ScheduleView />}
            {activeTab === 'expenses' && <ExpenseView />}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </AuthProvider>
  );
}

