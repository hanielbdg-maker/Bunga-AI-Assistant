import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Calculator, Plus, TrendingDown, TrendingUp, Wallet, Receipt, Filter, ChevronRight, PieChart } from 'lucide-react';
import { geminiService } from '@/src/lib/gemini';
import { toast } from 'sonner';

export default function ExpenseView() {
  const [expenses, setExpenses] = useState([
    { category: 'Travel', amount: 350, date: '2026-08-26', description: 'Jakarta BOM Return (Batik Air)' },
    { category: 'Accommodation', amount: 285, date: '2026-08-26', description: 'Radisson Goregaon (3 Nights)' },
    { category: 'Personal', amount: 120, date: '2026-08-28', description: 'Film City Tour & Transit' },
    { category: 'Legal', amount: 25, date: '2026-08-20', description: 'India e-Visa Fee' },
    { category: 'Transport', amount: 45, date: '2026-08-27', description: 'Local Transport (Taxis/Rickshaws)' },
  ]);

  const [tripInput, setTripInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulation, setSimulation] = useState<any[] | null>(null);

  const handleSimulate = async () => {
    if (!tripInput.trim()) return;
    setLoading(true);
    try {
      const result = await geminiService.simulateExpenses(tripInput);
      setSimulation(result);
      toast.success('Simulation complete');
    } catch (e) {
      toast.error('Simulation failed');
    } finally {
      setLoading(false);
    }
  };

  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col gap-1 px-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Financial Core</h1>
        <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest leading-none">AI Expense Simulation & Tracking</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-6 pt-8 px-8">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Transaction Ledger</CardTitle>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="h-10 w-10 text-zinc-400 hover:text-primary">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button className="h-10 px-6 bg-zinc-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">
                  <Plus className="mr-2 h-4 w-4" /> Add Record
                </Button>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8 pt-0">
              <div className="space-y-2">
                {expenses.map((exp, i) => (
                  <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-zinc-300 transition-all cursor-pointer group">
                    <div className="flex items-center gap-5">
                      <div className="h-12 w-12 rounded-xl bg-white border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <Receipt className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-zinc-800">{exp.description}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[9px] uppercase font-bold tracking-tighter border-zinc-200 text-zinc-400 h-4">{exp.category}</Badge>
                          <span className="text-[10px] text-zinc-400 font-mono italic">{exp.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="font-bold text-lg tracking-tight text-zinc-900">${exp.amount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-8 bg-zinc-100" />
              <div className="flex items-center justify-between px-2">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">Fiscal Total</span>
                  <span className="text-3xl font-black tracking-tighter text-zinc-900">${total.toLocaleString()}</span>
                </div>
                <Button variant="outline" className="rounded-xl border-2 border-zinc-100 font-bold uppercase text-[10px] tracking-widest hover:bg-zinc-50 flex gap-2">
                   <PieChart className="w-4 h-4" /> Breakdown
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-xl shadow-emerald-50 bg-emerald-600 text-white rounded-3xl">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <TrendingDown className="h-5 w-5 text-emerald-100" />
                  </div>
                  <Badge variant="outline" className="border-emerald-400/30 text-emerald-100 text-[9px] font-black uppercase tracking-widest">Astra Optimizer</Badge>
                </div>
                <h3 className="text-[10px] font-black text-emerald-200 mb-2 uppercase tracking-widest">Efficiency Savings</h3>
                <p className="text-4xl font-black tracking-tighter">$340.20</p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-emerald-700/50 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-white rounded-full" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-100">75% Target</span>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="h-10 w-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
                    <Wallet className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline" className="border-zinc-200 text-zinc-400 text-[9px] font-black uppercase tracking-widest">Budget Track</Badge>
                </div>
                <h3 className="text-[10px] font-black text-zinc-400 mb-2 uppercase tracking-widest">Residual Budget</h3>
                <p className="text-4xl font-black tracking-tighter text-zinc-900">$3,760</p>
                <p className="text-[10px] text-zinc-400 mt-4 leading-relaxed font-medium">Safe for additional q3 logistics & overseas accommodation.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden">
            <CardHeader className="pt-8 px-8">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
                Predictive AI Simulation <Calculator className="h-3.5 w-3.5" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <p className="text-xs text-zinc-500 font-medium leading-relaxed bg-zinc-50 p-4 rounded-2xl border border-zinc-100 italic">
                "Describe your upcoming trip and Astra will simulate the fiscal requirements based on regional market logic."
              </p>
              <div className="relative">
                <textarea
                  value={tripInput}
                  onChange={(e) => setTripInput(e.target.value)}
                  placeholder="Ex: 5 day business trip to Singapore for 2 people..."
                  className="w-full h-40 p-5 text-sm rounded-2xl bg-zinc-50 border-2 border-zinc-100 focus:outline-none focus:border-primary transition-all resize-none font-medium text-zinc-700 placeholder:text-zinc-300"
                />
                <div className="absolute right-4 bottom-4 flex gap-2">
                   <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                   <div className="w-2 h-2 rounded-full bg-primary/40" />
                </div>
              </div>
              <Button 
                onClick={handleSimulate} 
                className="w-full bg-primary text-white hover:bg-indigo-700 h-14 rounded-2xl shadow-lg shadow-indigo-200 font-black uppercase text-[11px] tracking-[0.2em]"
                disabled={loading || !tripInput.trim()}
              >
                {loading ? 'Processing Analysis...' : 'Compute Simulation'}
              </Button>

              {simulation && (
                <div className="pt-4 space-y-4 animate-in slide-in-from-top-4 duration-700">
                  <Separator className="bg-zinc-100" />
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Fiscal Projections</p>
                  <div className="space-y-3">
                    {simulation.map((item, i) => (
                      <div key={i} className="flex flex-col gap-2 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 group">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-800">
                          <span className="flex items-center gap-2"><ChevronRight className="w-3.5 h-3.5 text-primary" /> {item.category}</span>
                          <span className="text-primary">{item.currency} {item.estimatedAmount}</span>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-medium pl-5 leading-relaxed">{item.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

