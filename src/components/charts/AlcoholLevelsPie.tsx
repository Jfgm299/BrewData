'use client';

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";

interface AlcoholLevelData {
  level: string;
  count: number;
}

const BEER_THEME: Record<string, { color: string; order: number }> = {
  'strong':      { color: "#92400E", order: 1 },
  'standard':    { color: "#D97706", order: 2 },
  'soft':        { color: "#FBBF24", order: 3 },
};

export default function BeerJarChart() {
  const [data, setData] = useState<AlcoholLevelData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/charts/alcohol-levels`);
        const json: AlcoholLevelData[] = await res.json();
        const sortedData = json
          .filter(item => item.level.toLowerCase() !== 'unknown')
          .sort((a, b) => (BEER_THEME[a.level.toLowerCase()]?.order || 0) - (BEER_THEME[b.level.toLowerCase()]?.order || 0));
        setData(sortedData);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    }
    fetchData();
  }, []);

  const total = data.reduce((acc, curr) => acc + curr.count, 0);

  if (loading) return (
    <div className="h-[450px] w-full flex items-center justify-center bg-[#1a120b] rounded-3xl">
      <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] w-full py-12 bg-[#1a120b] rounded-3xl border border-white/5 shadow-2xl overflow-hidden relative">
      
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/wood-pattern.png')` }} />

      <TooltipProvider delayDuration={0}>
        <div className="relative group scale-110 mt-14">
          
          {/* ASA */}
          <div className="absolute -right-14 top-20 w-20 h-44 border-[14px] border-stone-800/80 rounded-r-[3.5rem] border-l-0 shadow-[10px_0_20px_rgba(0,0,0,0.5)] z-0" />

          {/* CUERPO DE CRISTAL */}
          <div className="relative w-52 h-80 bg-white/5 backdrop-blur-sm border-[6px] border-stone-700/30 rounded-b-[3.5rem] z-10">
            
            {/* NUBES DE ESPUMA (SIN TOCAR) */}
            <div className="absolute -top-14 left-4 w-full h-20 z-40 pointer-events-none">
              <div className="relative w-full h-full">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`cloud-${i}`}
                    className="absolute bg-white/95 rounded-full shadow-inner animate-sway"
                    style={{
                      width: `${40 + Math.random() * 20}px`,
                      height: `${40 + Math.random() * 20}px`,
                      left: `${i * 12 - 10}%`,
                      bottom: `${Math.random() * 10}px`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
              </div>
              {[...Array(10)].map((_, i) => (
                <div
                  key={`pop-${i}`}
                  className="absolute bg-white/95 rounded-full animate-pop"
                  style={{
                    width: `${6 + Math.random() * 6}px`,
                    height: `${6 + Math.random() * 6}px`,
                    left: `${Math.random() * 80}%`,
                    bottom: `${30 + Math.random() * 20}px`,
                    animationDelay: `${Math.random() * 4}s`,
                  }}
                />
              ))}
            </div>

            {/* CONTENEDOR DE LÍQUIDO + BURBUJAS INTERNAS */}
            <div className="absolute bottom-0 left-0 w-full h-full flex flex-col-reverse overflow-hidden rounded-b-[3.2rem]">
              {data.map((item) => {
                const heightPercentage = (item.count / total) * 100;
                const theme = BEER_THEME[item.level.toLowerCase()] || { color: '#ccc' };
                return (
                  <Tooltip key={item.level}>
                    <TooltipTrigger asChild>
                      <div
                        className="w-full relative z-20 transition-all duration-700 border-t border-white/10 hover:brightness-110 cursor-help"
                        style={{ height: `${heightPercentage}%`, backgroundColor: theme.color, boxShadow: 'inset 0 0 30px rgba(0,0,0,0.2)' }}
                      >
                        {/* BURBUJAS QUE SUBEN (ARREGLADAS) */}
                        {[...Array(4)].map((_, i) => (
                          <div 
                            key={i} 
                            className="absolute bottom-0 w-1 h-1 bg-white/40 rounded-full animate-rise"
                            style={{ 
                              left: `${5 + (Math.random() * 90)}%`, 
                              animationDelay: `${Math.random() * 6}s`,
                              animationDuration: `${3 + Math.random() * 3}s`
                            }} 
                          />
                        ))}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-[#2c241b] border-amber-900/50">
                      <p className="text-[10px] text-amber-500 font-black uppercase mb-1">{item.level}</p>
                      <p className="text-xl font-bold text-amber-50">{item.count} Beers</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}

              {/* BASE DE ESPUMA CUADRADA */}
              <div className="w-full h-14 bg-white relative z-30 shadow-[0_-5px_15px_rgba(255,255,255,0.2)]" />
            </div>

            {/* Brillo del cristal (SIN TOCAR - 60% height) */}
            <div className="absolute left-6 top-0 w-4 h-[60%] bg-white/10 skew-x-[-12deg] z-50 pointer-events-none rounded-b-[3rem]" />
          </div>
        </div>
      </TooltipProvider>

      {/* LEYENDA */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-4 px-8 w-full max-w-2xl">
        {Object.entries(BEER_THEME).reverse().map(([level, theme]) => {
          const item = data.find(d => d.level.toLowerCase() === level);
          if (!item) return null;
          return (
            <div key={level} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
              <div className="w-4 h-4 rounded-full shadow-inner"
                   style={{ backgroundColor: theme.color }} />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-stone-400 uppercase leading-none mb-1">{level}</span>
                <span className="text-sm font-bold text-stone-200">
                  {item.count} <span className="text-[10px] opacity-40 font-normal ml-1">Beers</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Animación de las burbujas internas */
        @keyframes rise {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateY(-500px) scale(2); opacity: 0; }
        }
        @keyframes sway {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-4px) scale(1.03) rotate(1deg); }
        }
        @keyframes pop {
          0% { transform: translateY(0) scale(0.6); opacity: 0; }
          30% { opacity: 0.8; }
          100% { transform: translateY(-70px) scale(1.4); opacity: 0; }
        }
        .animate-rise { animation: rise linear infinite; }
        .animate-sway { animation: sway ease-in-out infinite 4s; }
        .animate-pop { animation: pop ease-out infinite 3s; }
      `}} />
    </div>
  );
}