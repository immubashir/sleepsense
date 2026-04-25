'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type SPO2ChartProps = {
  data: { date: string; spo2_level: number }[];
};

const SPO2Chart = ({ data }: SPO2ChartProps) => {
  return (
    <div className="chart-container w-1/2">
      <h3 className="text-xl font-semibold text-violet-400">SPO2 Level</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="spo2_level" stroke="#10B981" fill="rgba(16, 185, 129, 0.2)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SPO2Chart;
