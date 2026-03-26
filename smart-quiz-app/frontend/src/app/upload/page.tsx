"use client"

import { useState } from 'react';
import { FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function UploadPage() {
  const [topic, setTopic] = useState('General');
  const [text, setText] = useState('');
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleUpload = async () => {
    if (!text.trim()) return;
    
    setStatus('uploading');

    try {
      const res = await axios.post('http://localhost:8000/upload/text', {
        topic: topic,
        text: text
      });
      setStatus('success');
      setMessage(res.data.message || 'Processing successful!');
      setText(''); // clear text on success
    } catch (err: any) {
      setStatus('error');
      setMessage(err.response?.data?.detail || 'An error occurred during submission.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
          Add Questions
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
          Paste your questions text below and Quesank will automatically extract them into interactive quizzes.
        </p>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] p-6 md:p-8 mb-6">
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject / Topic</label>
        <input 
          type="text" 
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Data Structures, React.js"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 mb-6 transition-all shadow-sm"
        />

        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Questions Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Paste your questions here. Example Format:\n\n1. What is the capital of France?\nA) Berlin\nB) Madrid\nC) Paris\nD) Rome\nAnswer: C\nExplanation: Because it is.`}
          rows={12}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 mb-6 transition-all shadow-sm resize-y font-mono text-sm leading-relaxed"
        ></textarea>

        <div className="flex justify-end mt-2">
            <button 
              onClick={handleUpload}
              disabled={status === 'uploading' || !text.trim()}
              className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-colors shadow-md shadow-blue-500/20 focus:ring-2 focus:ring-blue-500/50 flex-shrink-0"
            >
              Parse & Save Questions
            </button>
        </div>
      </div>

      {status === 'uploading' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 text-blue-600 dark:text-blue-400 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30">
          <Loader2 className="animate-spin" size={24} />
          <span className="font-semibold text-lg">Extracting and saving questions...</span>
        </motion.div>
      )}

      {status === 'success' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-4 p-6 bg-green-50 dark:bg-emerald-500/10 border border-green-200 dark:border-emerald-500/20 text-green-700 dark:text-emerald-400 rounded-2xl shadow-sm">
          <CheckCircle2 className="flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-bold text-lg text-green-800 dark:text-emerald-300">Success</h3>
            <p className="font-medium mt-1 text-green-700/80 dark:text-emerald-400/80">{message}</p>
          </div>
        </motion.div>
      )}

      {status === 'error' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-4 p-6 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 rounded-2xl shadow-sm">
          <AlertCircle className="flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-bold text-lg text-red-800 dark:text-red-300">Parsing Failed</h3>
            <p className="font-medium mt-1 text-red-700/80 dark:text-red-400/80">{message}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
