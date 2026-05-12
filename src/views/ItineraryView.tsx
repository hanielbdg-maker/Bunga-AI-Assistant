import { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { List, MapPin, Navigation, Plus, Save, Trash2, Zap, LayoutGrid, ChevronRight } from 'lucide-react';
import { geminiService } from '@/src/lib/gemini';
import { dbService } from '@/src/lib/db';
import { toast } from 'sonner';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function ItineraryView() {
  const [locations, setLocations] = useState<string[]>(['Mumbai BOM Airport', 'Radisson Goregaon', 'Bombay Exhibition Centre', 'Bollywood Film City']);
  const [newLoc, setNewLoc] = useState('');
  const [loading, setLoading] = useState(false);
  const [optimized, setOptimized] = useState<any>(null);

  const addLocation = () => {
    if (newLoc.trim()) {
      setLocations([...locations, newLoc]);
      setNewLoc('');
    }
  };

  const removeLocation = (index: number) => {
    setLocations(locations.filter((_, i) => i !== index));
  };

  const handleOptimize = async () => {
    setLoading(true);
    try {
      const result = await geminiService.optimizeRoute(locations);
      setOptimized(result);
      toast.success('Route optimized successfully!');
    } catch (e) {
      toast.error('Failed to optimize route');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await dbService.add('itineraries', {
        title: `Optimized Trip ${new Date().toLocaleDateString()}`,
        locations,
        optimizedRoute: optimized
      });
      toast.success('Itinerary saved to vault');
    } catch (e) {
      toast.error('Failed to save itinerary');
    }
  };

  if (!hasValidKey) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-12 text-center bg-white rounded-3xl shadow-sm border-2 border-zinc-200/50">
        <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center mb-8 border border-zinc-100 shadow-inner">
          <MapPin className="h-10 w-10 text-zinc-300" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight mb-2 text-zinc-900">Google Maps Key Required</h2>
        <p className="text-sm text-zinc-500 max-w-sm mb-10 font-medium">
          Optimization and visual mapping features require a valid Google Maps Platform API Key for processing.
        </p>
        <div className="text-left bg-zinc-900 p-8 rounded-3xl border border-zinc-800 max-w-md w-full shadow-2xl">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" /> Setup Protocols
          </p>
          <ol className="text-sm space-y-4 text-zinc-400 list-none pl-0">
             {[
               "Open System Settings (Gear)",
               "Navigate to Shared Secrets",
               "Define GOOGLE_MAPS_PLATFORM_KEY",
               "Inject production key & restart"
             ].map((step, i) => (
               <li key={i} className="flex gap-4 items-center">
                  <span className="text-[10px] font-mono text-zinc-600">0{i+1}</span>
                  <span className="font-medium">{step}</span>
               </li>
             ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="grid h-full lg:grid-cols-12 gap-6 pb-4">
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 space-y-6 overflow-auto pr-2">
        <div className="flex flex-col gap-1 px-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Path Optimizer</h1>
          <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest leading-none">Route Sequence Management</p>
        </div>

        <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
              <LayoutGrid className="w-3 h-3" /> Visit Manifest
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-2">
              <Input 
                value={newLoc} 
                onChange={(e) => setNewLoc(e.target.value)} 
                placeholder="Target address or city..."
                className="bg-zinc-50 border-zinc-200 h-12 rounded-xl focus:ring-primary focus:border-primary"
              />
              <Button onClick={addLocation} size="icon" variant="ghost" className="bg-zinc-100 h-12 w-12 rounded-xl hover:bg-primary hover:text-white transition-all">
                <Plus className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-3">
              {locations.map((loc, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 border border-zinc-100 group hover:border-zinc-300 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="h-6 w-6 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-[10px] font-black text-zinc-500 shadow-sm">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <span className="text-sm font-bold text-zinc-800">{loc}</span>
                  </div>
                  <button onClick={() => removeLocation(i)} className="text-zinc-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 flex gap-2">
              <Button 
                onClick={handleOptimize} 
                disabled={loading || locations.length < 2}
                className="flex-1 bg-primary text-white hover:bg-indigo-700 h-14 rounded-2xl shadow-lg shadow-indigo-200 font-bold uppercase text-[11px] tracking-widest"
              >
                {loading ? 'Processing...' : 'Solve Optimal Path'}
                <Zap className="ml-2 h-4 w-4 text-white" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {optimized && (
          <Card className="border-2 border-zinc-200/50 shadow-sm bg-white rounded-3xl overflow-hidden animate-in slide-in-from-top-4 duration-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Calculated Efficiency</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                  <span className="text-[9px] uppercase font-black text-zinc-400 tracking-widest leading-none mb-2">Distance</span>
                  <span className="text-2xl font-bold tracking-tight text-zinc-900">{optimized.estimatedDistanceKm} km</span>
                </div>
                <div className="flex flex-col bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                  <span className="text-[9px] uppercase font-black text-zinc-400 tracking-widest leading-none mb-2">Fuel Est.</span>
                  <span className="text-2xl font-bold tracking-tight text-zinc-900">{optimized.estimatedFuelLiters} L</span>
                </div>
              </div>
              <Separator className="bg-zinc-100" />
              <div className="space-y-3">
                 <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Optimized Transit Logic</p>
                 {optimized.optimizedSequence.map((s: string, i: number) => (
                   <div key={i} className="flex items-center gap-3 group">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    <span className="text-sm font-bold text-zinc-700 group-hover:text-primary transition-colors">{s}</span>
                   </div>
                 ))}
              </div>
              <Button onClick={handleSave} variant="outline" className="w-full h-12 border-2 border-zinc-100 rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:bg-zinc-50">
                <Save className="mr-2 h-4 w-4" />
                Commit to Vault
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Map View */}
      <div className="lg:col-span-8 relative rounded-[2.5rem] overflow-hidden shadow-sm border-2 border-zinc-200/50 bg-white min-h-[600px]">
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
          <Badge className="bg-white/80 backdrop-blur-xl text-zinc-900 border-2 border-zinc-100 shadow-lg px-6 py-2.5 flex items-center gap-3 rounded-2xl">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">Satellite Channel Active</span>
          </Badge>
        </div>
        
        <APIProvider apiKey={API_KEY}>
          <Map
            defaultCenter={{ lat: 37.7749, lng: -122.4194 }}
            defaultZoom={10}
            mapId="ASTRA_MAP"
            disableDefaultUI={true}
            style={{ width: '100%', height: '100%' }}
          >
            <AdvancedMarker position={{ lat: 37.7749, lng: -122.4194 }}>
               <Pin background="var(--primary)" glyphColor="#fff" borderColor="transparent" />
            </AdvancedMarker>
          </Map>
        </APIProvider>
      </div>
    </div>
  );
}

