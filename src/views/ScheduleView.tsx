import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Clock, Plus, Filter, LayoutGrid, CheckCircle2, Circle, MoreVertical, Search, MapPin, Users, Link } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ScheduleView() {
  const [meetings] = useState([
    {
      id: 1,
      title: 'Arrival in Mumbai',
      time: '08:00 AM',
      location: 'BOM Airport',
      attendees: ['User'],
      priority: 'Medium'
    },
    {
      id: 2,
      title: 'Fi India 2026 Expo',
      time: '10:00 AM',
      location: 'BEC Goregaon',
      attendees: ['Trade Partners'],
      priority: 'High'
    },
    {
      id: 3,
      title: 'Film City Tour (Free Time)',
      time: '11:00 AM',
      location: 'Goregaon West',
      attendees: ['Personal'],
      priority: 'Medium'
    }
  ]);

  const [tasks] = useState([
    { title: 'Download Fi India e-badge', done: true },
    { title: 'Check-in Radisson Goregaon', done: false },
    { title: 'Update return flight (Aug 29)', done: true },
    { title: 'Reserve Film City Tour', done: false },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Agenda Core</h1>
          <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest leading-none">AI Priority Management & Scheduling</p>
        </div>
        <div className="flex gap-2">
           <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-primary transition-colors" />
              <Input placeholder="Search logs..." className="pl-10 h-10 w-48 rounded-xl bg-white border-2 border-zinc-100 focus:border-primary transition-all" />
           </div>
           <Button className="h-10 px-6 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100">
             <Plus className="mr-2 h-4 w-4" /> New Event
           </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Timeline (Tall Box) */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between px-8 pt-8 pb-6">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
                <CalendarIcon className="w-3.5 h-3.5" /> Temporal Sequence
              </CardTitle>
              <div className="flex gap-1 bg-zinc-50 p-1 rounded-lg border border-zinc-100">
                 <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase px-3 rounded-md bg-white shadow-sm text-zinc-900 border border-zinc-100">Today</Button>
                 <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase px-3 rounded-md text-zinc-400">Week</Button>
                 <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase px-3 rounded-md text-zinc-400">Month</Button>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8 pt-0">
              <div className="relative space-y-4">
                <div className="absolute left-[3.25rem] top-4 bottom-4 w-px border-l-2 border-dashed border-zinc-100" />
                {meetings.map((event, i) => (
                  <div key={i} className="flex gap-6 items-start group relative">
                    <div className="w-16 pt-1 text-right">
                       <span className="text-[10px] font-mono font-black text-zinc-400">{event.time.split(' ')[0]}</span>
                       <span className="block text-[8px] font-mono text-zinc-300">{event.time.split(' ')[1]}</span>
                    </div>
                    <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border-2 border-zinc-200 group-hover:border-primary transition-colors shadow-sm">
                       <div className="h-2 w-2 rounded-full bg-zinc-200 group-hover:bg-primary transition-colors" />
                    </div>
                    <div className="flex-1 p-5 rounded-2xl bg-zinc-50 border border-zinc-100 group-hover:border-zinc-300 group-hover:bg-white transition-all cursor-pointer">
                       <div className="flex justify-between items-start mb-2">
                          <h4 className="text-sm font-bold text-zinc-800">{event.title}</h4>
                          <Badge variant="outline" className={`text-[8px] uppercase font-black px-2 py-0.5 border-zinc-200 ${
                             event.priority === 'High' ? 'text-red-500' : event.priority === 'Medium' ? 'text-primary' : 'text-zinc-400'
                          }`}>
                            {event.priority}
                          </Badge>
                       </div>
                       <div className="flex flex-wrap gap-x-6 gap-y-1">
                         <div className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                            <MapPin className="w-3 h-3" /> {event.location}
                         </div>
                         <div className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                            <Users className="w-3 h-3" /> {event.attendees.join(', ')}
                         </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Task List (Square Box) */}
        <div className="lg:col-span-5 space-y-6">
           <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden h-full flex flex-col">
              <CardHeader className="px-8 pt-8 pb-6">
                 <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center justify-between">
                    <span>Task Backlog</span>
                    <Badge className="bg-primary/10 text-primary border-none text-[9px] font-black px-2">{tasks.filter(t => !t.done).length} Pending</Badge>
                 </CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8 pt-0 flex-1 flex flex-col">
                 <div className="space-y-3 flex-1">
                    {tasks.map((task, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 group hover:bg-white hover:border-zinc-300 transition-all cursor-pointer">
                         <div className={`h-6 w-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
                            task.done ? 'bg-primary border-primary' : 'bg-white border-zinc-200'
                         }`}>
                            {task.done && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                         </div>
                         <span className={`text-sm font-bold flex-1 ${task.done ? 'text-zinc-300 line-through' : 'text-zinc-800'}`}>
                           {task.title}
                         </span>
                         <button className="text-zinc-300 hover:text-zinc-900 opacity-0 group-hover:opacity-100 transition-all">
                            <MoreVertical className="w-4 h-4" />
                         </button>
                      </div>
                    ))}
                 </div>
                 <div className="mt-8 pt-6 border-t border-zinc-100">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4">Productivity Velocity</p>
                    <div className="h-3 w-full bg-zinc-50 rounded-full border border-zinc-100 overflow-hidden">
                       <div className="h-full w-[65%] bg-primary rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)] animate-pulse" />
                    </div>
                    <div className="mt-2 flex justify-between text-[9px] font-bold text-zinc-400">
                       <span>65% Complete</span>
                       <span>Target: 100%</span>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}

