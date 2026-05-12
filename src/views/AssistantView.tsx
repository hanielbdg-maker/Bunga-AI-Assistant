import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, User, Bot, Sparkles, Paperclip, Mic, ShieldCheck } from 'lucide-react';
import { geminiService } from '@/src/lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { dbService } from '@/src/lib/db';
import { useAuth } from '@/src/components/AuthProvider';

export default function AssistantView() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string, id?: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;

    // Load initial messages
    const loadMessages = async () => {
      try {
        const history = await dbService.list(`chats/${user.uid}/messages`);
        if (history && history.length > 0) {
          // Sort by createdAt
          const sorted = history.sort((a, b) => {
            const timeA = a.createdAt?.toMillis?.() || 0;
            const timeB = b.createdAt?.toMillis?.() || 0;
            return timeA - timeB;
          });
          setMessages(sorted as any);
        } else {
          // Add greeting if no history
          const greeting = { 
            role: 'model' as const, 
            content: "Hello! I'm Astra, your personal administrative assistant. I've optimized your travel routes and synced your board reports. How can I help you further?" 
          };
          setMessages([greeting]);
          await dbService.add(`chats/${user.uid}/messages`, greeting);
        }
      } catch (error) {
        console.error("Failed to load history:", error);
      } finally {
        setInitializing(false);
      }
    };

    loadMessages();
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading || !user) return;

    const userMessage = { role: 'user' as const, content: input.trim() };
    setInput('');
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      // Save user message
      await dbService.add(`chats/${user.uid}/messages`, userMessage);

      // Get logic from Gemini
      const responseContent = await geminiService.chat(userMessage.content, messages);
      const modelMessage = { role: 'model' as const, content: responseContent || "I'm sorry, I couldn't process that." };
      
      // Save model message
      await dbService.add(`chats/${user.uid}/messages`, modelMessage);
      
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage = { role: 'model' as const, content: "Something went wrong. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (initializing) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Synchronizing Astra Core</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3 text-zinc-900">
            Astra AI <Sparkles className="h-6 w-6 text-primary animate-pulse" />
          </h1>
          <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest leading-none">Administrative Intelligence Channel</p>
        </div>
        <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 uppercase text-[9px] font-black tracking-widest px-4 py-1.5 rounded-full flex gap-2 items-center">
          <ShieldCheck className="w-3 h-3" />
          Encrypted
        </Badge>
      </div>

      <Card className="flex-1 border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden flex flex-col">
        <ScrollArea className="flex-1 p-8" ref={scrollRef}>
          <div className="space-y-8 max-w-4xl mx-auto">
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-zinc-900' : 'bg-primary'}`}>
                    {m.role === 'user' ? (
                      <User className="h-5 w-5 text-zinc-400" />
                    ) : (
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                         <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  <div className={`max-w-[80%] rounded-3xl px-6 py-4 text-sm leading-relaxed shadow-sm border ${
                    m.role === 'user' 
                      ? 'bg-zinc-900 text-white border-zinc-800 rounded-tr-none' 
                      : 'bg-zinc-50 text-zinc-800 border-zinc-100 rounded-tl-none'
                  }`}>
                    {m.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary shadow-sm">
                   <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                   </div>
                </div>
                <div className="flex items-center gap-1.5 bg-zinc-50 border border-zinc-100 rounded-3xl px-6 py-4">
                  <span className="h-1.5 w-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-8 border-t border-zinc-100 bg-zinc-50/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto flex items-center gap-3 bg-white rounded-2xl p-2.5 border-2 border-zinc-200 focus-within:border-primary transition-all shadow-md shadow-zinc-200/20">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-primary shrink-0 transition-colors">
              <Paperclip className="h-5 w-5" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query Astra administrative core..."
              className="border-none bg-transparent focus-visible:ring-0 shadow-none text-sm px-2 font-medium text-zinc-800 placeholder:text-zinc-400"
            />
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-primary shrink-0 transition-colors">
              <Mic className="h-5 w-5" />
            </Button>
            <Button 
              onClick={handleSend} 
              disabled={loading || !input.trim()}
              className="bg-primary text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 shrink-0 h-10 px-6 rounded-xl font-bold uppercase text-[10px] tracking-widest transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Command
              <Send className="ml-2 h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="mt-6 flex gap-6 text-[9px] text-zinc-400 uppercase font-black tracking-[0.3em] justify-center opacity-40">
            <span>Core v1.0.4</span>
            <span>•</span>
            <span>Strategic Protocols Active</span>
            <span>•</span>
            <span>AI Studio</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

