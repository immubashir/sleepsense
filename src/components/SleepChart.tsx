'use client';

import { ResponsiveContainer, BarChart, Bar, Line, LineChart, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ComposedChart } from 'recharts';

type SleepDataEntry = {
  date: string;
  hours: number;
  heart_rate_avg?: number;
  spo2_avg?: number;
};

export default function SleepChart({ data }: { data: SleepDataEntry[] }) {
  return (
    <div className="bg-[#2b3855] text-white p-4 rounded-xl shadow w-full h-[400px]">
      <h2 className="text-lg font-semibold mb-4">Sleep Overview</h2>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey="date" />
          <YAxis yAxisId="left" label={{ value: "Sleep (hrs)", angle: -90, position: "insideLeft" }} />
          <YAxis yAxisId="right" orientation="right" label={{ value: "Vitals", angle: 90, position: "insideRight" }} />

          <Tooltip />
          <Legend />

          <Bar yAxisId="left" dataKey="hours" fill="#98DED9" name="Sleep (hrs)" />
          {/* <Line yAxisId="right" type="monotone" dataKey="heart_rate_avg" stroke="#EF4444" name="Heart Rate (bpm)" />
          <Line yAxisId="right" type="monotone" dataKey="spo2_avg" stroke="#10B981" name="SPO2 (%)" /> */}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
