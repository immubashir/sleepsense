import Image from 'next/image';
import React from 'react';

type SummaryCardProps = {
  title: string;
  value: string | number;
  unit?: string;
  color?: string;
  icon?: React.ReactNode;
  max?: number;
};

const SummaryCard = ({
  title,
  value,
  unit = '',
  color = '#3B82F6', // Default to blue
  icon,
  max = 100,
}: SummaryCardProps) => {
  // Step 1: Parse the value
  const numericValue = (() => {
    const parsed = parseFloat(String(value));
    return isNaN(parsed) ? 0 : parsed;
  })();

  // Step 2: Check if the title is 'Average Sleep' to apply sleep score logic
  let sleep_score = numericValue; // Default to numericValue for non-sleep metrics

  // Only calculate sleep score and category for 'Average Sleep'
  if (title === 'Average Sleep') {
    sleep_score = Math.min(Math.floor(numericValue * 12.5), 100); // Calculate sleep score
  }

  // Step 3: Define categories based on sleep score
  let sleep_category = '';
  if (title === 'Average Sleep') {  // Apply category only for 'Average Sleep'
    if (sleep_score >= 85) {
      sleep_category = 'High';
    } else if (sleep_score >= 65) {
      sleep_category = 'Medium';
    } else {
      sleep_category = 'Low';
    }
  }

  // Calculate categories for "Heart Rate"
  let heart_rate_category = '';
  if (title === 'Heart Rate') {
    if (numericValue < 60) {
      heart_rate_category = 'Low';
    } else if (numericValue >= 60 && numericValue <= 100) {
      heart_rate_category = 'Normal';
    } else {
      heart_rate_category = 'High';
    }
  }
  // Calculate categories for "SPO2 Level"
  let spo2_category = '';
  if (title === 'SPO2 Level') {
    if (numericValue < 90) {
      spo2_category = 'Low';
    } else if (numericValue >= 90 && numericValue <= 100) {
      spo2_category = 'Normal';
    } else {
      spo2_category = 'High';
    }
  }


  // Step 4: Calculate the percentage (0–100)
  const percentage = Math.min(100, Math.max(0, (sleep_score / max) * 100));

  // Step 5: Calculate SVG properties for the progress circle
  const radius = 16; // Slightly adjusted for simplicity (circumference ≈ 100.53)
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine color based on Heart Rate or SPO2 Level
  let dynamicColor = color;
  if (title === 'Heart Rate') {
    dynamicColor = numericValue > 100 ? '#F7374F' : '#E63E6D'; // Red for high, blue for normal
  }
  if (title === 'SPO2 Level') {
    dynamicColor = numericValue < 90 ? '#16C47F' : '#7ED7C1'; // Red for low, green for normal
  }

  // Debugging logs
  console.log(`[SummaryCard] Title: ${title}`);
  console.log(`[SummaryCard] Raw Value: ${value}`);
  console.log(`[SummaryCard] Numeric Value: ${numericValue}`);
  console.log(`[SummaryCard] Sleep Score: ${sleep_score}`);
  console.log(`[SummaryCard] Sleep Category: ${sleep_category}`);
  console.log(`[SummaryCard] Max: ${max}`);
  console.log(`[SummaryCard] Percentage: ${percentage}%`);
  console.log(`[SummaryCard] Color: ${dynamicColor}`);
  console.log(`[SummaryCard] Circumference: ${circumference}`);
  console.log(`[SummaryCard] strokeDasharray: ${strokeDasharray}`);
  console.log(`[SummaryCard] strokeDashoffset: ${strokeDashoffset}`);

  return (
    <div className="bg-[#4c2661] shadow-md rounded-xl p-4 w-full">
      <h3 className="text-white font-black text-md mb-2">{title}</h3>
      {/* <Image src={"images/heart.svg"} height={10} width={10} alt='j'/> */}
      <div className="relative w-20 h-20 mx-auto mb-3">
        <svg width="100%" height="100%" viewBox="0 0 36 36">
          {/* Rotate to start at the top */}
          <g transform="rotate(-90 18 18)">
            {/* Background circle */}
            <circle
              cx="18"
              cy="18"
              r={radius}
              fill="transparent"
              stroke="#"
              strokeWidth="3"
            />
            {/* Foreground circle (progress) */}
            <circle
              cx="18"
              cy="18"
              r={radius}
              fill="transparent"
              stroke={dynamicColor} // Dynamic color based on condition
              strokeWidth="3"
              strokeDasharray={`${circumference} ${circumference}`} // Fixed dynamic value
              strokeDashoffset={strokeDashoffset} // Fixed dynamic value
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.3s ease, stroke 0.3s ease' }}
            />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-sm font-black text-white">
          {icon}
          <div className="text-md">
            {sleep_score.toFixed(1)} {}
          </div>
          {/* Display sleep hours inside the circle (only for 'Average Sleep') */}
          {title === 'Average Sleep' && (
            <div className="text-xs text-gray-100 mt-1">
              {numericValue.toFixed(1)} hrs
            </div>
          )}
          {/* Display unit for Heart Rate and SPO2 */}
          {title === 'Heart Rate' && (
            <div className="text-xs text-gray-100 mt-1">
              bpm
            </div>
          )}
          {title === 'SPO2 Level' && (
            <div className="text-xs text-gray-100 mt-1">
              %
            </div>
          )}
        </div>
      </div>
      {title === 'Average Sleep' && (
        <div className=" mt-4">
          <p className=" font-black text-white text-sm">Sleep Category:<span className='text-cyan-400'> {`${sleep_category}`}</span></p>
          <p className="text-gray-200 text-sm font-black">{`Score: ${sleep_score}`}</p>
        </div>
      )}
      {title === 'Heart Rate' && (
        <div className=" mt-4">
          <p className=" font-black text-white text-sm">Heart Rate Category: <span className='text-cyan-400'>{`${heart_rate_category}`}</span> </p>
          <p className="text-gray-200 text-sm font-black">{`Heart Rate: ${numericValue.toFixed(1)} bpm`}</p>
        </div>
      )}
      {title === 'SPO2 Level' && (
        <div className=" mt-4">
          <p className=" font-black text-white text-sm">SPO2 Category: <span className='text-cyan-400'>{`${spo2_category}`}</span></p>
          <p className="text-gray-200 text-sm font-black">{`SPO2: ${numericValue.toFixed(1)} %`}</p>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
