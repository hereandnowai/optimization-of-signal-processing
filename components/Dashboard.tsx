import React from 'react';
import { ProcessingResult, SignalType } from '../types';
import AudioVisualization from './AudioVisualization';
import ImageVisualization from './ImageVisualization';
import CommVisualization from './CommVisualization';
import MetricsDisplay from './MetricsDisplay';
import ExportOptions from './ExportOptions';
import Feedback from './Feedback';
import ConfidenceDisplay from './ConfidenceDisplay';

interface DashboardProps {
  result: ProcessingResult;
}

const Dashboard: React.FC<DashboardProps> = ({ result }) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-[#FFDF00] mb-4">Before vs. After Comparison</h3>
        <div className="bg-black/20 p-4 rounded-lg ring-1 ring-[#FFDF00]/20">
          {result.signalType === SignalType.AUDIO && (
            <AudioVisualization beforeData={result.beforeData} afterData={result.afterData} />
          )}
          {result.signalType === SignalType.IMAGE && (
            <ImageVisualization beforeData={result.beforeData} afterData={result.afterData} />
          )}
          {result.signalType === SignalType.COMMUNICATION && (
            <CommVisualization beforeData={result.beforeData} afterData={result.afterData} />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-black/20 p-6 rounded-lg ring-1 ring-[#FFDF00]/20 h-full">
              <h3 className="text-xl font-bold text-[#FFDF00] mb-4">AI Model Analysis</h3>
              <p className="text-gray-300 whitespace-pre-wrap leading-relaxed text-sm">
                {result.aiAnalysis}
              </p>
            </div>
        </div>
        <div className="space-y-8">
            <div className="bg-black/20 p-6 rounded-lg ring-1 ring-[#FFDF00]/20">
              <h3 className="text-xl font-bold text-[#FFDF00] mb-4">Performance Metrics</h3>
              <MetricsDisplay metrics={result.metrics} />
            </div>
            <div className="bg-black/20 p-6 rounded-lg ring-1 ring-[#FFDF00]/20">
              <h3 className="text-xl font-bold text-[#FFDF00] mb-4">Processing Confidence</h3>
              <ConfidenceDisplay score={result.confidenceScore} warning={result.lowConfidenceWarning} />
            </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-black/20 p-6 rounded-lg ring-1 ring-[#FFDF00]/20">
          <ExportOptions signalType={result.signalType} />
          <Feedback />
      </div>
    </div>
  );
};

export default Dashboard;
