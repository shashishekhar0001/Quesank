"use client"

import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart3, BookOpen, Target, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Welcome back, User</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-lg">Here's an overview of your practice progress.</p>
        </div>
        <Link 
          href="/quiz"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-blue-500/20"
        >
          <BookOpen size={20} />
          Start Practice
        </Link>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-blue-600 animate-spin"></div>
            <p className="text-slate-500 font-medium">Loading your stats...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Quizzes Taken" 
              value={stats?.total_quizzes || 0} 
              icon={<BookOpen className="text-blue-500" />} 
              trend="Total history"
              color="blue"
            />
            <StatCard 
              title="Total Questions" 
              value={stats?.total_questions_attempted || 0} 
              icon={<Target className="text-violet-500" />} 
              trend="Attempted"
              color="violet"
            />
            <StatCard 
              title="Avg. Accuracy" 
              value={`${(stats?.overall_accuracy || 0).toFixed(1)}%`} 
              icon={<BarChart3 className="text-emerald-500" />} 
              trend="Overall performance"
              color="emerald"
            />
            <StatCard 
              title="Time Spent" 
              value="---" 
              icon={<Clock className="text-amber-500" />} 
              trend="Coming soon"
              color="amber"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Quick Actions</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ActionCard 
                  title="Add Questions" 
                  desc="Paste text to add to bank"
                  href="/upload"
                  color="blue"
                />
                <ActionCard 
                  title="View Analytics" 
                  desc="Deep dive into your performance"
                  href="/analytics"
                  color="violet"
                />
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Weak Topics</h3>
              <div className="flex-1 flex flex-col justify-center text-slate-500 dark:text-slate-400 font-medium">
                {stats?.topic_performance?.length > 0 ? (
                  <div className="w-full space-y-4">
                     {stats.topic_performance.map((tp: any, idx: number) => (
                       <div key={idx} className="flex items-center justify-between">
                         <span className="font-semibold text-slate-700 dark:text-slate-300">{tp.topic}</span>
                         <span className={`px-2 py-1 rounded-md text-sm font-bold ${tp.accuracy > 70 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'}`}>
                           {tp.accuracy.toFixed(1)}%
                         </span>
                       </div>
                     ))}
                  </div>
                ) : (
                  <p className="text-center italic text-sm">Take some quizzes to see your weak topics.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, trend, color }: any) {
  const bgColors: any = {
    blue: "bg-blue-50 dark:bg-blue-500/10",
    violet: "bg-violet-50 dark:bg-violet-500/10",
    emerald: "bg-emerald-50 dark:bg-emerald-500/10",
    amber: "bg-amber-50 dark:bg-amber-500/10",
  };
  
  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-600 dark:text-slate-400 font-semibold text-sm">{title}</h3>
        <div className={`p-2 rounded-xl ${bgColors[color]}`}>
          {icon}
        </div>
      </div>
      <div className="mt-auto">
        <p className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">{value}</p>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-500">{trend}</p>
      </div>
    </div>
  );
}

function ActionCard({ title, desc, href, color }: any) {
  const borderColors: any = {
    blue: "hover:border-blue-300 dark:hover:border-blue-700",
    violet: "hover:border-violet-300 dark:hover:border-violet-700",
  }
  
  return (
    <Link href={href} className={`flex flex-col p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 transition-all hover:shadow-md ${borderColors[color]} group`}>
      <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
        {title}
        <ArrowRight size={18} className="text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
      </h4>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">{desc}</p>
    </Link>
  )
}
