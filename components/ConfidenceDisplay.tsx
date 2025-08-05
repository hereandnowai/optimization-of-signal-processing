import React from 'react';

interface ConfidenceDisplayProps {
  score: number;
  warning?: string;
}

const ConfidenceDisplay: React.FC<ConfidenceDisplayProps> = ({ score, warning }) => {
  const percentage = Math.round(score * 100);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  let colorClass = 'text-[#FFDF00]';
  if (percentage < 75) colorClass = 'text-yellow-400';
  if (percentage < 60) colorClass = 'text-red-400';

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative flex items-center justify-center">
        <svg className="transform -rotate-90" width="100" height="100" viewBox="0 0 100 100">
          <circle
            className="text-gray-700"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50"
            cy="50"
          />
          <circle
            className={`${colorClass} transition-all duration-500 ease-out`}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50"
            cy="50"
          />
        </svg>
        <span className={`absolute text-3xl font-bold ${colorClass}`}>{percentage}%</span>
      </div>
      {warning && (
        <div className="w-full text-center bg-yellow-900/50 border border-yellow-700 rounded-lg p-2">
            <p className="text-xs text-yellow-300">{warning}</p>
        </div>
      )}
    </div>
  );
};

export default ConfidenceDisplay;
