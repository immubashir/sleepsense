'use client';
import React from 'react';

interface GaugeCardProps {
  title: string;
  value: string | number;
  max: number;
  unit?: string;
  color?: string;
}

const GaugeCard: React.FC<GaugeCardProps> = (props) => {
  // Extract props with defaults
  const { 
    title = 'Metric',
    value = 0,
    max = 100,
    unit = '',
    color = '#3B82F6' // Default blue
  } = props;
  
  // Parse value to number
  const numericValue = typeof value === 'number' 
    ? value 
    : parseFloat(String(value).replace(/[^\d.-]/g, '')) || 0;
  
  // Calculate percentage (0-100)
  const percentage = Math.min(100, Math.max(0, (numericValue / max) * 100));
  
  // Calculate the arc values
  const arcLength = percentage / 100 * 360;
  
  console.log(`[${title}] Value: ${numericValue}, Max: ${max}, Percentage: ${percentage}%, Arc: ${arcLength}°`);

  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-full max-w-xs">
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      
      <div className="relative w-24 h-24 mx-auto">
        {/* Use Tailwind border properties for simplicity */}
        <div className="w-full h-full rounded-full border-4 border-gray-200"></div>
        
        {/* Simple gauge using CSS conic-gradient */}
        <div 
          className="absolute top-0 left-0 w-full h-full rounded-full overflow-hidden"
          style={{
            background: `conic-gradient(
              ${color} 0deg, 
              ${color} ${arcLength}deg, 
              transparent ${arcLength}deg, 
              transparent 360deg
            )`,
            clipPath: 'circle(48%)',
            margin: '2px', // To account for the outer border
          }}
        ></div>
        
        {/* Inner white circle with value */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          <div className="bg-white rounded-full w-4/5 h-4/5 flex items-center justify-center">
            <div className="text-lg font-medium text-gray-800">
              {numericValue.toFixed(1)} {unit}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaugeCard;