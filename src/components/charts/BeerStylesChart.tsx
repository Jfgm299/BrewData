'use client';

import { useEffect, useState, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
  Plugin
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Loader2 } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// --- CUSTOM PLUGIN: THE BEER MUG EXTENSION ---
const beerMugPlugin: Plugin<'bar'> = {
  id: 'beerMugPlugin',
  afterDatasetsDraw(chart) {
    const { ctx, data } = chart;
    
    chart.getDatasetMeta(0).data.forEach((bar: any, index) => {
      const { x, y, width, base } = bar;
      const height = base - y;
      if (height <= 0) return;

      ctx.save();

      // 1. DRAW FOAM (The white head)
      ctx.fillStyle = "#FFFFFF";
      const foamHeight = 15;
      const foamWidth = width + 6;
      // Draw a rounded rectangle for foam
      ctx.beginPath();
      ctx.roundRect(x - foamWidth / 2, y - foamHeight / 2, foamWidth, foamHeight, 8);
      ctx.fill();

      // 2. DRAW THE HANDLE
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      // A simple arc for the mug handle
      ctx.arc(x + width / 2, y + height / 2, 12, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      // 3. DRAW BUBBLES (Tiny details)
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      for (let i = 0; i < 3; i++) {
        const bx = x + (Math.random() - 0.5) * (width * 0.6);
        const by = y + Math.random() * height;
        ctx.beginPath();
        ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });
  }
};

interface BeerStyleData {
  style: string;
  count: number;
}

export default function BeerStylesChart() {
  const [data, setData] = useState<BeerStyleData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/charts/beers-by-style`);
        const json: BeerStyleData[] = await res.json();
        const topStyles = json.sort((a, b) => b.count - a.count).slice(0, 6);
        setData(topStyles);
      } catch (e) {
        console.error("Error fetching styles", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const chartData: ChartData<'bar'> = {
    labels: data.map((d) => d.style),
    datasets: [
      {
        data: data.map((d) => d.count),
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return "#FBBF24";
          const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, "#D97706"); // Darker at bottom
          gradient.addColorStop(1, "#FBBF24"); // Lighter at top (near foam)
          return gradient;
        },
        borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 },
        borderWidth: 0,
        barPercentage: 0.5,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 30 } },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1c1917",
        titleColor: "#FBBF24",
        callbacks: {
          label: (context) => ` ${context.raw} Varieties`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { 
          color: "#a8a29e", 
          font: { size: 10, weight: 'bold' },
          maxRotation: 30,
          minRotation: 30
        }
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(255,255,255,0.05)" },
        ticks: { color: "#78716c", font: { size: 9 } }
      }
    }
  };

  if (loading) return (
    <div className="h-[350px] flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
    </div>
  );

  return (
    // CAMBIO: Usamos h-full para que el padre (Analytics) decida la altura
    // Mantenemos tus estilos de diseño físico
    <div className="relative w-full h-full bg-[#1a120b] rounded-xl p-6 overflow-hidden border-b-[12px] border-[#3d2b1f] shadow-2xl">
      {/* Wood Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/wood-pattern.png')` }} />
      
      {/* Chart Canvas */}
      <div className="relative z-10 h-full w-full">
        <Bar data={chartData} options={options} plugins={[beerMugPlugin]} />
      </div>

      {/* Bar Counter Shelf */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
}