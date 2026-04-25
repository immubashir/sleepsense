'use client';

import { useEffect, useState } from 'react';
import SummaryCard from '@/components/SummaryCard';
import Link from 'next/link';

export default function CustomDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('manual_analytics');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) {
    return <div className="p-6">No analytics data found. Please enter values manually first.</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-purple-300">📊 Custom Analytics View</h1>

      <div className="flex gap-4">
        <SummaryCard title="Average Sleep" value={data.avg_sleep} max={100} unit="hrs" color="#3A59D1" />
        <SummaryCard title="Heart Rate" value={data.avg_hr} max={100} unit="bpm" color="#A13333" />
        <SummaryCard title="SPO2 Level" value={data.avg_spo2} max={100} unit="%" color="#EAB308" />
      </div>

      <div className="mt-4 text-lg bg-slate-800/40 rounded-lg px-6 py-4">
        <h2 className="text-xl font-bold text-violet-300 mb-2">🎯 GPA Prediction</h2>
        <p className="text-5xl text-cyan-400 font-bold">{data.gpa.toFixed(2)}</p>
      </div>

      <div className="mt-6 bg-slate-800/40 p-4 rounded-lg shadow text-white">
        <h3 className="text-xl font-semibold text-violet-400">📌 Suggestions</h3>
        <p>💤 Sleep Tip: {data.suggestions.sleep_suggestion}</p>
        <p>💓 Heart Rate Tip: {data.suggestions.heart_rate_suggestion}</p>
        <p>🫁 SPO2 Tip: {data.suggestions.spo2_suggestion}</p>
      </div>
      <Link href="/">
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 mt-6">
          ⬅️ Return to Home
        </button>
      </Link>
    </div>
  );
}
