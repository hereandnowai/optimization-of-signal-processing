
import React from 'react';

interface ImageVisualizationProps {
  beforeData: string;
  afterData: string;
}

const ImageVisualization: React.FC<ImageVisualizationProps> = ({ beforeData, afterData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h4 className="text-lg font-semibold text-center text-gray-300 mb-2">Before Processing</h4>
        <img src={beforeData} alt="Before" className="w-full h-auto rounded-lg shadow-lg object-contain" style={{maxHeight: '400px'}}/>
      </div>
      <div>
        <h4 className="text-lg font-semibold text-center text-gray-300 mb-2">After Processing</h4>
        <img src={afterData} alt="After" className="w-full h-auto rounded-lg shadow-lg object-contain" style={{maxHeight: '400px'}}/>
      </div>
    </div>
  );
};

export default ImageVisualization;
