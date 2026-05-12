import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Wallet, TrendingUp, Clock, MessageSquare, ShieldCheck, FileText, Zap, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/src/components/AuthProvider';
import { motion } from 'motion/react';

export default function DashboardView() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 h-full flex flex-col animate-in fade-in duration-700">
      {/* Header Info */}
      <header className="flex justify-between items-center bg-white p-6 rounded-3xl border-2 border-zinc-200/50 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900 leading-none">Astra Executive</h1>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">AI Administrative Core • v1.0.4</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-tighter italic">Secure Vault Active</span>
          </div>
          <div className="text-right">
             <p className="text-sm font-bold text-zinc-900 leading-none">{user?.displayName}</p>
             <p className="text-[10px] text-zinc-400 mt-1">{user?.email}</p>
          </div>
        </div>
      </header>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-grow overflow-auto pb-4">
        
        {/* Travel Path (Large Box) */}
        <Card className="md:col-span-12 lg:col-span-5 lg:row-span-4 bg-white border-2 border-zinc-200/50 shadow-sm rounded-3xl overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold text-zinc-800">Route Optimization</CardTitle>
            <Badge variant="outline" className="text-[10px] font-mono border-zinc-200 text-zinc-400">ACTIVE_VISIT</Badge>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col pt-0">
             <div className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 flex-1 relative">
                <div className="absolute left-10 top-10 bottom-10 w-px border-l-2 border-dashed border-zinc-200" />
                <div className="space-y-8 relative">
                   <div className="flex gap-4 items-center">
                     <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-indigo-50" />
                     <div>
                       <p className="text-xs font-bold">Mumbai Airport (BOM)</p>
                       <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">Arrival: Aug 26</p>
                     </div>
                   </div>
                   <div className="flex gap-4 items-center">
                     <div className="w-4 h-4 rounded-full bg-white border-2 border-primary ring-4 ring-zinc-50" />
                     <div>
                       <p className="text-xs font-bold text-zinc-800">Radisson Goregaon</p>
                       <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">Stay: 2.4km from Venue</p>
                     </div>
                   </div>
                   <div className="flex gap-4 items-center">
                     <div className="w-4 h-4 rounded-full bg-white border-2 border-zinc-300 ring-4 ring-zinc-50" />
                     <div>
                       <p className="text-xs font-bold text-zinc-400">Fi India 2026 (BEC)</p>
                       <p className="text-[10px] text-zinc-300 uppercase tracking-tighter italic">Visit: Aug 27</p>
                     </div>
                   </div>
                </div>
                <div className="mt-8 p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl">
                   <p className="text-[9px] font-black uppercase text-primary tracking-[0.2em] mb-2">Efficiency Analysis</p>
                   <p className="text-xs font-medium text-indigo-900 leading-relaxed">
                     Optimization reduced travel time by 18.4% and fuel costs by £24.50 compared to standard GPS logic.
                   </p>
                </div>
             </div>
          </CardContent>
        </Card>

        {/* Next Meeting (Square Box) - Primary Color */}
        <Card className="md:col-span-6 lg:col-span-3 lg:row-span-2 bg-primary text-white border-none shadow-xl shadow-indigo-100 rounded-3xl flex flex-col p-6">
           <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-2">Upcoming Focus</span>
           <div className="mt-auto">
             <p className="text-4xl font-light tracking-tighter mb-1">Aug <span className="text-xl opacity-60">27</span></p>
             <p className="text-lg font-bold leading-tight line-clamp-1">Fi India 2026</p>
             <p className="text-xs opacity-70 mt-1">BEC Mumbai (Goregaon)</p>
             <div className="h-1 w-full bg-white/20 rounded-full mt-6 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '100%' }} 
                  className="h-full bg-white rounded-full" 
                />
             </div>
           </div>
        </Card>

        {/* Communication (Tall Box) */}
        <Card className="md:col-span-6 lg:col-span-4 lg:row-span-4 bg-white border-2 border-zinc-200/50 shadow-sm rounded-3xl overflow-hidden flex flex-col">
           <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold text-zinc-800">Communications</CardTitle>
              <Badge className="bg-red-500 text-white border-none text-[9px] font-black uppercase tracking-tighter">4 Urgent</Badge>
           </CardHeader>
           <CardContent className="space-y-4">
              {[
                { sender: 'Sarah J.', role: 'CEO', title: 'Draft: Q3 Board Review', msg: 'Aura has drafted the response...', time: '09:12' },
                { sender: 'Delta Logistics', role: 'Support', title: 'Invoice Approval Needed', msg: 'Pending simulation of travel...', time: '08:45' },
                { sender: 'Astra Core', role: 'System', title: 'Weekly Sync Complete', msg: '14 files archived to vault', time: '07:00' },
              ].map((comm, i) => (
                <div key={i} className="p-3 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-zinc-300 transition-all cursor-pointer">
                   <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-wider">{comm.sender} • {comm.role}</span>
                      <span className="text-[10px] text-zinc-400 font-mono">{comm.time}</span>
                   </div>
                   <p className="text-xs font-bold text-zinc-800 mb-0.5">{comm.title}</p>
                   <p className="text-[10px] text-zinc-500 line-clamp-1">{comm.msg}</p>
                </div>
              ))}
           </CardContent>
        </Card>

        {/* Documents (Square Box) - Dark Theme */}
        <Card className="md:col-span-6 lg:col-span-3 lg:row-span-2 bg-zinc-900 text-white border-none rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Documents</span>
               <FileText className="w-5 h-5 text-zinc-600" />
            </div>
            <div className="mt-8">
               <h4 className="text-4xl font-light tracking-tighter">2.4k</h4>
               <p className="text-[10px] text-zinc-500 mt-1">Managed files in Astra Cloud</p>
               <div className="flex gap-2 mt-4">
                  <span className="text-[8px] border border-zinc-800 px-2 py-1 rounded text-zinc-400 uppercase font-black">OCR_ENABLED</span>
                  <span className="text-[8px] bg-zinc-800 px-2 py-1 rounded text-zinc-400 uppercase font-black tracking-widest">INDEXED</span>
               </div>
            </div>
        </Card>

        {/* Expenses (Wide Box) */}
        <Card className="md:col-span-12 lg:col-span-7 lg:row-span-2 bg-white border-2 border-zinc-200/50 shadow-sm rounded-3xl p-6 overflow-hidden">
           <div className="flex justify-between items-center mb-6">
              <CardTitle className="text-lg font-bold text-zinc-800">Expense Analysis</CardTitle>
              <div className="flex gap-2">
                 <Badge variant="secondary" className="bg-zinc-100 text-zinc-500 font-black text-[9px] uppercase tracking-tighter cursor-pointer">Preview Mode</Badge>
                 <Button size="sm" className="h-7 bg-primary text-white text-[9px] font-black uppercase tracking-widest px-4 rounded-full">Report Output</Button>
              </div>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Projected', value: '$1,240.00', color: 'text-zinc-900' },
                { label: 'Tax Deduct', value: '$248.00', color: 'text-zinc-900' },
                { label: 'Optimization', value: '-$142.00', color: 'text-emerald-600' },
                { label: 'Budget Health', value: '92%', color: 'text-zinc-900', border: true },
              ].map((stat, i) => (
                <div key={i} className={`p-4 rounded-2xl bg-zinc-50 border ${stat.border ? 'border-primary/20' : 'border-zinc-100'}`}>
                   <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">{stat.label}</p>
                   <p className={`text-xl font-bold tracking-tight ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
           </div>
        </Card>

        {/* Smart Reminders (Banner Box) */}
        <Card className="md:col-span-12 lg:col-span-5 lg:row-span-2 bg-indigo-50 border-2 border-indigo-100/50 shadow-sm rounded-3xl p-6">
           <CardTitle className="text-sm font-black text-indigo-900 uppercase tracking-[0.2em] mb-4">Smart Reminders</CardTitle>
           <div className="space-y-2">
              {[
                { text: 'Send optimized itinerary to client', done: false },
                { text: 'Confirm flight accommodation', done: true },
                { text: 'Verify travel insurance data', done: false },
              ].map((rem, i) => (
                <div key={i} className="flex gap-4 items-center group cursor-pointer">
                   <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${rem.done ? 'bg-primary border-primary' : 'border-indigo-200 bg-white group-hover:border-primary'}`}>
                      {rem.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                   </div>
                   <p className={`text-xs font-medium ${rem.done ? 'text-indigo-400 line-through' : 'text-indigo-900'}`}>
                      {rem.text}
                   </p>
                </div>
              ))}
           </div>
        </Card>

      </div>

      {/* Status Bar */}
      <footer className="mt-auto pt-4 flex justify-between items-center text-[9px] font-mono font-bold text-zinc-400 tracking-tighter">
         <div className="flex gap-8">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> ENCRYPTED_SSL: AES-256</span>
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> SYNC_SATUS: 100%_OK</span>
         </div>
         <p className="uppercase opacity-50 tracking-widest">Astra Assistant Engine © 2026 • Build 2.4.0</p>
      </footer>
    </div>
  );
}

