import React from 'react';
import { SignalType } from '../types';

interface ExportOptionsProps {
  signalType: SignalType;
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ signalType }) => {
  const getFileTypes = () => {
    switch (signalType) {
      case SignalType.AUDIO:
        return ['WAV', 'MP3'];
      case SignalType.IMAGE:
        return ['PNG', 'JPG'];
      case SignalType.COMMUNICATION:
        return ['CSV', 'Binary'];
      default:
        return [];
    }
  };

  const handleExport = (fileType: string) => {
    // In a real app, this would trigger a download of the processed file.
    alert(`Exporting as ${fileType}... (demonstration)`);
  };

  return (
    <div>
        <h4 className="text-lg font-semibold text-white mb-2">Export Processed Signal</h4>
        <div className="flex items-center space-x-3">
        {getFileTypes().map((type) => (
            <button
            key={type}
            onClick={() => handleExport(type)}
            className="px-4 py-2 text-sm font-medium text-[#FFDF00] bg-[#005555]/50 rounded-md hover:bg-[#006666] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:ring-offset-2 focus:ring-offset-[#002B2B]"
            >
            Download {type}
            </button>
        ))}
        </div>
    </div>
  );
};

export default ExportOptions;