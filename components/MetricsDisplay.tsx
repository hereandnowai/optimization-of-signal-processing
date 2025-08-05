import React from 'react';
import { ProcessingResult } from '../types';

interface MetricsDisplayProps {
  metrics: ProcessingResult['metrics'];
}

const MetricItem: React.FC<{ label: string, before: string, after: string }> = ({ label, before, after }) => (
  <div className="flex justify-between items-baseline">
    <span className="font-semibold text-gray-300">{label}:</span>
    <div className="text-right">
      <span className="text-red-400">{before}</span>
      <span className="mx-2 text-gray-500">→</span>
      <span className="font-bold text-[#FFDF00]">{after}</span>
    </div>
  </div>
);

const MetricsDisplay: React.FC<MetricsDisplayProps> = ({ metrics }) => {
  return (
    <div className="space-y-4">
      {metrics.snr && <MetricItem label="SNR" before={metrics.snr.before} after={metrics.snr.after} />}
      {metrics.psnr && <MetricItem label="PSNR" before={metrics.psnr.before} after={metrics.psnr.after} />}
      {metrics.ssim && <MetricItem label="SSIM" before={metrics.ssim.before} after={metrics.ssim.after} />}
    </div>
  );
};

export default MetricsDisplay;