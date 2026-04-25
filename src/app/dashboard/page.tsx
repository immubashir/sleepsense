'use client';

import dynamic from 'next/dynamic';

const SummaryCard = dynamic(() => import('@/components/SummaryCard'), { ssr: false });
import { useSession, signIn } from 'next-auth/react';
import { useEffect, useState } from 'react';
import SleepChart from '@/components/SleepChart';
import SPO2Chart from '@/components/SPO2Chart';
import HeartRateChart from '@/components/HeartRateChart';
import Image from 'next/image';


export default function Dashboard() {
  const { data: session, status } = useSession();

  const [sleepData, setSleepData] = useState([]);
  // State for fake Heart Rate and SPO2 data
  const [heartRateData, setHeartRateData] = useState<{ date: string; heart_rate: number }[]>([]);
  const [spo2Data, setSpo2Data] = useState<{ date: string; spo2_level: number }[]>([]);

  const [summary, setSummary] = useState<{
    avg_sleep: number;
    avg_spo2: number;
    avg_hr: number;
    sleep_suggestion: string;
    heart_rate_suggestion: string;
    spo2_suggestion: string;
  } | null>(null);
  const [sleepScore, setSleepScore] = useState<number | null>(null);
  const [sleepCategory, setSleepCategory] = useState<string | null>(null);
  const [predictedGPA, setPredictedGPA] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // State for Carousel
  const [currentSuggestionIndex, setCurrentSuggestionIndex] = useState(0);
  const suggestions = [
    summary?.sleep_suggestion,
    summary?.heart_rate_suggestion,
    summary?.spo2_suggestion,
  ];

  useEffect(() => {
    const fetchSleep = async () => {
      if (!session?.accessToken) return;

      try {
        const res = await fetch('http://127.0.0.1:5000/api/fit/sleep', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: session.accessToken,
            email: session.user?.email,
          }),
        });


        const data = await res.json();
        console.log("✅ Full API response:", data);  // 👈 Add this

        setSleepData(data.sleepData || []);
        setSummary(data.summary || null);
        setSleepScore(data.sleepScore ?? null);
        setSleepCategory(data.sleepCategory ?? null);
        setPredictedGPA(data.predictedGPA ?? null);
        // Generate fake data for Heart Rate and SPO2 from sleepData
        const fakeHeartRateData = data.sleepData.map((entry: any) => ({
          date: entry.date,
          // Simulate resting heart rate range: 55–75 bpm
          heart_rate: Math.floor(Math.random() * (75 - 55 + 1)) + 55,
        }));
        setHeartRateData(fakeHeartRateData);
        

        const fakeSPO2Data = data.sleepData.map((entry: any) => ({
          date: entry.date,
          spo2_level: Math.floor(Math.random() * (100 - 92 + 1)) + 92, // 92–100%
        }));
        setSpo2Data(fakeSPO2Data);

      } catch (err) {
        console.error('Error fetching sleep data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSleep();
  }, [session]);

  // Carousel Logic
  const goToPreviousSuggestion = () => {
    setCurrentSuggestionIndex((prevIndex) => (prevIndex === 0 ? 2 : prevIndex - 1));
  };

  const goToNextSuggestion = () => {
    setCurrentSuggestionIndex((prevIndex) => (prevIndex === 2 ? 0 : prevIndex + 1));
  };

  if (status === 'loading') {
    return <div className="p-4">Loading...</div>;
  }
  
  if (!session) {
    return (
      <div className="p-6 h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold text-white mb-4">Please sign in to view your dashboard.</h2>
        <button
          onClick={() => signIn('google')}
          className="bg-white text-black px-6 py-2 rounded shadow cursor-pointer flex gap-2 font-bold"
        >
          <Image src={"images/google-icon.svg"} height={25} width={25} alt='google'/>
          Sign in with Google
        </button>
      </div>
    );
  }
  
  if (loading) {
    return <div className="p-4">Loading dashboard data...</div>;
  }
  

  return (
    <div className="p-6 space-y-6 w-full">
      <h1 className="text-3xl font-black">Hi, <span className='text-purple-300'>{session.user?.name} ! ✨✨</span></h1>

      {summary && (
        <div className="flex gap-4 w-full flex-1">
          <SummaryCard
            title="Average Sleep"
            value={summary.avg_sleep}
            max={100}
            unit="hrs"
            color="#3A59D1"
          />
          <SummaryCard
            title="Heart Rate"
            value={summary.avg_hr}
            max={100}
            unit="bpm"
            color="#A13333"
          />
          <SummaryCard
            title="SPO2 Level"
            value={summary.avg_spo2}
            max={100}
            unit="%"
            color="#EAB308"
          />
        </div>
      )}

      {sleepScore !== null && (
        <div className="mt-4 text-lg">
          💤 <strong>Sleep Score:</strong> {Math.round(sleepScore)} / 100
          <br />
          🌟 <strong>Sleep Quality:</strong>{' '}
          {sleepCategory === 'High' ? (
            <span className="text-green-600 font-semibold">{sleepCategory}</span>
          ) : sleepCategory === 'Medium' ? (
            <span className="text-yellow-600 font-semibold">{sleepCategory}</span>
          ) : (
            <span className="text-red-600 font-semibold">{sleepCategory}</span>
          )}
        </div>
      )}

<div className="flex gap-4 mt-8">
    {/* Predicted GPA */}
    {predictedGPA !== null && (
      <div className="text-lg px-4 py-4 bg-slate-800/40 rounded-lg w-1/3 flex flex-col gap-8 items-center justify-between">
        <h1 className="font-black text">🎓 Predicted GPA</h1>
        <h1 className="text-5xl text-cyan-400 font-black">
          {predictedGPA.toFixed(2)}
        </h1>
      </div>
    )}

    {/* Suggestions Carousel */}
    {summary && suggestions[currentSuggestionIndex] && (
      <div className="w-2/3 text-lg bg-slate-800/40 p-4 rounded-lg shadow-lg h-full">
        <h3 className="text-xl font-semibold text-violet-400">Suggestion:</h3>
        <p>{suggestions[currentSuggestionIndex]}</p>
        {/* Carousel Arrows */}
        <div className="flex justify-between mt-4">
          <button
            onClick={goToPreviousSuggestion}
            className="text-white font-semibold px-3 py-1 rounded-full border border-white hover:bg-blue-100 hover:text-black text-sm cursor-pointer"
          >
            &#8592; Previous
          </button>
          <button
            onClick={goToNextSuggestion}
            className="text-black bg-white text-sm cursor-pointer font-semibold px-3 py-1 rounded-full  border--600 hover:bg-blue-100"
          >
            Next &#8594;
          </button>
        </div>
      </div>
    )}
  </div>
  <div className='flex gap-4'>
    <SPO2Chart data={spo2Data} />
    <HeartRateChart data={heartRateData} />
  </div>
      <SleepChart data={sleepData} />
    </div>
  );
}
