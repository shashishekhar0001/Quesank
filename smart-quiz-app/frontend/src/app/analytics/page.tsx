"use client"

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  ArcElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { BarChart3, TrendingUp, Target, BrainCircuit, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:8000/analytics/summary');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-12 flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium animate-pulse">Crunching your performance numbers...</p>
      </div>
    );
  }

  if (!stats || stats.total_quizzes === 0) {
    return (
      <div className="max-w-5xl mx-auto py-12 text-center">
         <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-12 shadow-sm flex flex-col items-center">
            <BarChart3 size={48} className="text-slate-300 dark:text-slate-600 mb-4" />
            <h1 className="text-2xl font-bold mb-2">No Analytics Available</h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">Not enough data to display analytics. Go take a quiz first to see your performance charts here.</p>
         </div>
      </div>
    );
  }

  // Common chart options 
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#1e293b' : '#e2e8f0';

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { family: 'inherit', weight: 'bold' as const }
        }
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor }
      }
    }
  };

  // 1. Accuracy over time
  const historyLabels = stats.history.map((_: any, i: number) => `Quiz ${i + 1}`);
  const historyData = stats.history.map((h: any) => h.accuracy);
  
  const lineChartData = {
    labels: historyLabels,
    datasets: [
      {
        label: 'Accuracy (%)',
        data: historyData,
        borderColor: '#3b82f6', // blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#3b82f6',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ]
  };

  // 2. Topic Performance (Bar Chart)
  const topicLabels = stats.topic_performance.map((tp: any) => tp.topic);
  const topicAccuracyData = stats.topic_performance.map((tp: any) => tp.accuracy);
  
  const barChartData = {
    labels: topicLabels,
    datasets: [
      {
        label: 'Topic Accuracy (%)',
        data: topicAccuracyData,
        backgroundColor: '#8b5cf6', // violet-500
        borderRadius: 6,
      }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto py-8 lg:py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
          <BarChart3 className="text-blue-600" size={32} />
          Performance Analytics
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Detailed insights into your progress and weak areas.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
         <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex items-center gap-6">
           <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-200 dark:border-blue-800/40">
              <Target size={32} />
           </div>
           <div>
             <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Overall Accuracy</p>
             <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.overall_accuracy.toFixed(1)}%</p>
           </div>
         </div>
         <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex items-center gap-6">
           <div className="p-4 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-200 dark:border-emerald-800/40">
              <TrendingUp size={32} />
           </div>
           <div>
             <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Quizzes Taken</p>
             <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.total_quizzes}</p>
           </div>
         </div>
         <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex items-center gap-6">
           <div className="p-4 bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 rounded-2xl border border-amber-200 dark:border-amber-800/40">
              <BrainCircuit size={32} />
           </div>
           <div>
             <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Attempted</p>
             <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.total_questions_attempted}</p>
           </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Accuracy Over Time</h3>
          <div className="h-72 w-full">
            <Line data={lineChartData} options={commonOptions} />
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Topic Performance</h3>
          <div className="h-72 w-full">
            <Bar data={barChartData} options={commonOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
