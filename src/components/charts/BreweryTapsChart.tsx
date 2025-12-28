'use client';

import { useEffect, useState } from "react";
import { Loader2, Beer } from "lucide-react";

interface BreweryData {
  brewery: string;
  count: number;
}

export default function BreweryTapsChart() {
  const [data, setData] = useState<BreweryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBars, setShowBars] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/charts/top-breweries`);
        const json = await res.json();
        setData(json);
        setLoading(false);

        // Trigger animation shortly after data is set
        setTimeout(() => setShowBars(true), 150);

      } catch (e) {
        console.error("Error fetching breweries", e);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const maxCount = data.length > 0 ? Math.max(...data.map(d => d.count)) : 1;

  if (loading) return (
    <div className="relative w-full h-full bg-[#1a1a1a] rounded-3xl flex items-center justify-center border-4 border-[#3d2b1f] shadow-[inset_0_0_80px_rgba(0,0,0,0.9)]">
      <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
    </div>
  );

  return (
    <div className="relative w-full h-full bg-[#1a1a1a] rounded-3xl p-8 border-4 border-[#3d2b1f] shadow-[inset_0_0_80px_rgba(0,0,0,0.9)] overflow-hidden font-serif animate-in fade-in duration-500">
      
      {/* Chalkboard texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/black-chalkboard.png')` }}
      />

      <h3 className="relative z-10 text-stone-200 text-2xl mb-10 border-b border-stone-800 pb-2 italic flex justify-between items-baseline">
        Top Breweries 
        <span className="text-[10px] uppercase not-italic text-stone-500 tracking-[0.3em]">
          Freshly Tapped
        </span>
      </h3>

      <div className="space-y-10 relative z-10">
        {data.map((item) => {

          // If showBars is false, width is 0 to start the animation from the left
          const widthPercentage = showBars ? (item.count / maxCount) * 100 : 0;
          
          return (
            <div key={item.brewery} className="group">

              <div className="flex justify-between mb-2 items-end">
                <span className="text-stone-300 text-xs font-bold uppercase tracking-widest">
                  {item.brewery}
                </span>

                <span className="text-amber-500/60 text-[10px] font-mono">
                  {item.count} VARIETIES
                </span>
              </div>

              <div className="flex items-center gap-4">

                {/* Beer tap icon */}
                <div className="w-6 h-10 bg-gradient-to-b from-stone-500 via-stone-700 to-stone-900 rounded-t-sm relative shadow-xl border-x border-white/5">
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-2 bg-stone-800 rounded-r-full border-y border-stone-600" />
                </div>

                {/* Pipe bar */}
                <div className="flex-1 h-5 bg-black/40 rounded-full relative overflow-hidden border border-white/5 shadow-inner">

                  {/* Flowing beer bar */}
                  <div
                    className="h-full bg-gradient-to-r from-amber-800 via-amber-500 to-amber-200 rounded-full transition-all duration-1000 ease-out relative"
                    style={{ width: `${widthPercentage}%` }}
                  >

                    {/* Moving bubbles */}
                    <div className="absolute inset-0 overflow-hidden">
                      {[...Array(3)].map((_, j) => (
                        <div
                          key={j}
                          className="absolute w-1 h-1 bg-white/40 rounded-full animate-flow"
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${j * 0.6}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* STATIC beer cap indicator (no blinking, no pulsing) */}
                  <div
                    className="absolute h-8 w-8 bg-white rounded-full -top-1.5 shadow-[0_0_15px_rgba(255,255,255,0.6)] border border-white/40 transition-all duration-700"
                    style={{
                      left: `calc(${widthPercentage}% - 15px)`,
                      opacity: widthPercentage > 5 ? 1 : 0
                    }}
                  />
                </div>

                {/* Beer icon turns gold when near max */}
                <Beer
                  className={`w-5 h-5 transition-colors duration-700 ${
                    widthPercentage > 80 ? 'text-amber-400' : 'text-stone-800'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Signature text */}
      <div className="absolute bottom-4 right-8 opacity-20 rotate-[-10deg]">
        <span className="text-white text-3xl font-signature">Cheers!</span>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flow {
          0% { transform: translateX(-10px); opacity: 0; }
          50% { opacity: 0.7; }
          100% { transform: translateX(40px); opacity: 0; }
        }

        .animate-flow { animation: flow 1.5s linear infinite; }

        @font-face {
          font-family: 'signature';
          src: url('https://fonts.gstatic.com/s/coveredbyyourgrace/v12/6N0S8eD0Q3U2yqU8W_tXm3idC6BObCnhf8E.woff2');
        }

        .font-signature { font-family: 'signature', cursive; }
      `}} />

    </div>
  );
}