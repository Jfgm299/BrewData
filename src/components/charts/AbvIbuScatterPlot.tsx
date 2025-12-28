'use client';

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
  Plugin
} from "chart.js";
import { Scatter } from "react-chartjs-2";
import { Loader2 } from "lucide-react";

ChartJS.register(LinearScale, PointElement, Tooltip, Legend);

// Helper to get color based on ABV (matching your Jar logic)
const getBeerColor = (abv: number) => {
  if (abv < 4.5) return "#FDE68A"; // Soft (Light Yellow)
  if (abv <= 7.5) return "#FBBF24"; // Standard (Amber)
  return "#D97706";                // Strong (Deep Orange/Brown)
};

const quadrantsPlugin: Plugin<'scatter'> = {
  id: 'quadrants',
  beforeDraw(chart) {
    const { ctx, chartArea: { top, bottom, left, right }, scales: { x, y } } = chart;
    const midX = x.getPixelForValue(7.5); 
    const midY = y.getPixelForValue(60); 

    ctx.save();
    ctx.fillStyle = 'rgba(239, 68, 68, 0.08)'; 
    ctx.fillRect(midX, top, right - midX, midY - top);
    ctx.fillStyle = 'rgba(34, 197, 94, 0.05)';
    ctx.fillRect(left, midY, midX - left, bottom - midY);
    ctx.restore();
  }
};

interface ScatterPoint {
  alcohol_percentage: number;
  bitterness: number;
  name: string;
}

export default function AbvIbuScatterChart() {
  const [data, setData] = useState<ScatterPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/charts/abv-ibu-correlation`);
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error("Error fetching scatter data:", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Prepare points with their specific colors
  const points = data.map((d) => {
    const abv = d.alcohol_percentage < 1 ? d.alcohol_percentage * 100 : d.alcohol_percentage;
    return {
      x: abv,
      y: d.bitterness,
      name: d.name,
      color: getBeerColor(abv) // Assign color here
    };
  });

  const chartData: ChartData<'scatter'> = {
    datasets: [
      {
        label: "Beers",
        data: points,
        // We pass an array of colors so each point gets its own
        backgroundColor: points.map(p => p.color),
        borderColor: "#FFFFFF",
        borderWidth: 1,
        pointRadius: 5,
        pointHoverRadius: 10,
        pointHoverBackgroundColor: (context: any) => context.raw.color,
        pointHoverBorderColor: "#FFFFFF",
      },
    ],
  };

  const options: ChartOptions<'scatter'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1c1917",
        titleColor: "#FBBF24",
        bodyColor: "#e7e5e4",
        padding: 12,
        borderColor: "#444",
        borderWidth: 1,
        callbacks: {
          label: (context: any) => {
            const raw = context.raw;
            const category = raw.x < 4.5 ? 'SOFT' : raw.x <= 7.5 ? 'STANDARD' : 'STRONG';
            return [
              `🍺 ${raw.name}`,
              `Type: ${category}`,
              `Strength: ${raw.x.toFixed(1)}% ABV`,
              `IBU: ${raw.y}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        min: 2,
        max: 14,
        title: { display: true, text: "ALCOHOL (%)", color: "#a8a29e", font: { weight: 'bold', size: 10 } },
        ticks: { color: "#78716c" },
        grid: { color: "rgba(255,255,255,0.03)" }
      },
      y: {
        min: 0,
        max: 120,
        title: { display: true, text: "BITTERNESS (IBU)", color: "#a8a29e", font: { weight: 'bold', size: 10 } },
        ticks: { color: "#78716c" },
        grid: { color: "rgba(255,255,255,0.03)" }
      }
    }
  };

  if (loading) return (
    <div className="h-[400px] flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-2xl h-[480px] bg-[#2d1b10] rounded-[60px/100px] border-[14px] border-[#1a0f0a] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* WOOD GRAIN */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/wood-pattern.png'), 
                              repeating-linear-gradient(90deg, transparent, transparent 38px, rgba(0,0,0,0.4) 40px)`,
          }}
        />

        {/* METAL BANDS */}
        <div className="absolute top-[15%] left-0 w-full h-6 bg-gradient-to-b from-[#333] via-[#000] to-[#333] opacity-90 z-10" />
        <div className="absolute bottom-[15%] left-0 w-full h-6 bg-gradient-to-b from-[#333] via-[#000] to-[#333] opacity-90 z-10" />

        {/* LEGEND INSIDE BARREL */}
        <div className="absolute top-6 w-full flex justify-center gap-6 z-30 pointer-events-none">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#FDE68A]" /><span className="text-[8px] text-stone-400 font-bold">SOFT</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#FBBF24]" /><span className="text-[8px] text-stone-400 font-bold">STANDARD</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#D97706]" /><span className="text-[8px] text-stone-400 font-bold">STRONG</span></div>
        </div>

        {/* CHART */}
        <div className="relative z-20 h-full w-full p-10 pt-16">
          <Scatter data={chartData} options={options} plugins={[quadrantsPlugin]} />
        </div>
      </div>
      
    </div>
  );
}