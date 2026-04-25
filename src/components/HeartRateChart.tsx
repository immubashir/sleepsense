'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type HeartRateChartProps = {
  data: { date: string; heart_rate: number }[];
};

const HeartRateChart = ({ data }: HeartRateChartProps) => {
  return (
    <div className="chart-container w-1/2">
      <h3 className="text-xl font-semibold text-violet-400">Heart Rate</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="heart_rate" stroke="#A13333" fill="rgba(163, 51, 51, 0.2)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HeartRateChart;
