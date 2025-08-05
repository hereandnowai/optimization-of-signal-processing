import React from 'react';

interface ControlPanelProps {
  isProcessing: boolean;
  isRealtime: boolean;
  onProcess: () => void;
  onToggleRealtime: (isRealtime: boolean) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isProcessing,
  isRealtime,
  onProcess,
  onToggleRealtime,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center space-x-3">
        <label htmlFor="realtime-toggle" className="text-gray-300 font-medium">
          Real-Time Mode
        </label>
        <button
          type="button"
          className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:ring-offset-2 focus:ring-offset-[#002B2B] ${
            isRealtime ? 'bg-[#FFDF00]' : 'bg-gray-600'
          }`}
          role="switch"
          aria-checked={isRealtime}
          onClick={() => onToggleRealtime(!isRealtime)}
          disabled={isProcessing}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              isRealtime ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
        <span className="text-xs text-gray-400">(Low latency, &lt;100ms)</span>
      </div>
      <button
        onClick={onProcess}
        disabled={isProcessing}
        className="w-full md:w-auto px-8 py-3 text-lg font-bold text-[#004040] rounded-lg transition-all duration-300 ease-in-out bg-[#FFDF00] hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-400/50"
      >
        {isProcessing ? 'Processing...' : 'Optimize Signal'}
      </button>
    </div>
  );
};

export default ControlPanel;