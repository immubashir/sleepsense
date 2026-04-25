// 'use client';

// import dynamic from 'next/dynamic';

// const SummaryCard = dynamic(() => import('@/components/SummaryCard'), { ssr: false });


// import { useSession } from 'next-auth/react';
// import { useEffect, useState } from 'react';
// import SleepChart from '@/components/SleepChart';
// // import SummaryCard from '@/components/SummaryCard';

// export default function Dashboard() {
//   const { data: session, status } = useSession();

//   const [sleepData, setSleepData] = useState([]);
//   const [summary, setSummary] = useState<{
//     avg_sleep: number;
//     avg_spo2: number;
//     avg_hr: number;
//   } | null>(null);
//   const [sleepScore, setSleepScore] = useState<number | null>(null);
//   const [sleepCategory, setSleepCategory] = useState<string | null>(null);
//   const [predictedGPA, setPredictedGPA] = useState<number | null>(null);
//   const [loading, setLoading] = useState(true);


//     useEffect(() => {
//       const fetchSleep = async () => {
//         if (!session?.accessToken) return;
    
//         try {
//           const res = await fetch('http://127.0.0.1:5000/api/fit/sleep', {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//               token: session.accessToken,
//               email: session.user?.email,
//             }),
//           });
    
//           const data = await res.json();
//           console.log("✅ Full API response:", data);  // 👈 Add this
    
//           setSleepData(data.sleepData || []);
//           setSummary(data.summary || null);
//           setSleepScore(data.sleepScore ?? null);
//           setSleepCategory(data.sleepCategory ?? null);
//           setPredictedGPA(data.predictedGPA ?? null);
//         } catch (err) {
//           console.error('Error fetching sleep data:', err);
//         } finally {
//           setLoading(false);
//         }
//       };
    
//       fetchSleep();
//     }, [session]);

//   if (status === 'loading' || loading) return <div className="p-4">Loading dashboard...</div>;
//   if (!session) return <div className="p-4">Please sign in to view your dashboard.</div>;

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-3xl font-bold">Welcome, {session.user?.name}</h1>

//       {summary && (
//         <div className="flex gap-4 flex-wrap">
//           <div className="flex flex-wrap gap-4 justify-center">
//           <SummaryCard
//             title="Average Sleep"
//             value={summary.avg_sleep}
//             max={8}
//             unit="hrs"
//             color="#EF4444" // Red
//           />
//           <SummaryCard
//             title="Heart Rate"
//             value={summary.avg_hr}
//             max={100}
//             unit="bpm"
//             color="#10B981" // Green
//           />
//           <SummaryCard
//             title="SPO2"
//             value={summary.avg_spo2}
//             max={100}
//             unit="%"
//             color="#EAB308" // Yellow
//           />
//           </div>
//         </div>
//       )}

//       {sleepScore !== null && (
//         <div className="mt-4 text-lg">
//           💤 <strong>Sleep Score:</strong> {Math.round(sleepScore)} / 100
//           <br />
//           🌟 <strong>Sleep Quality:</strong>{' '}
//           {sleepCategory === 'High' ? (
//             <span className="text-green-600 font-semibold">{sleepCategory}</span>
//           ) : sleepCategory === 'Medium' ? (
//             <span className="text-yellow-600 font-semibold">{sleepCategory}</span>
//           ) : (
//             <span className="text-red-600 font-semibold">{sleepCategory}</span>
//           )}
//         </div>
//       )}


//       {predictedGPA !== null && (
//         <div className="mt-2 text-lg">
//           🎓 <strong>Predicted GPA:</strong>{' '}
//           <span className="text-blue-700 font-semibold">{predictedGPA.toFixed(2)}</span>
//         </div>
//       )}

//       <SleepChart data={sleepData} />
//     </div>
//   );
// }
