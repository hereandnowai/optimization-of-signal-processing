import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AudioVisualizationProps {
  beforeData: any[];
  afterData: any[];
}

const VisualizationChart: React.FC<{ data: any[], title: string, color: string }> = ({ data, title, color }) => (
    <div className="w-full">
        <h4 className="text-lg font-semibold text-center text-gray-300 mb-2">{title}</h4>
        <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="x" stroke="#A0AEC0" />
                <YAxis stroke="#A0AEC0" />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
                    labelStyle={{ color: '#E2E8F0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="y" name="Amplitude" stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
);

const AudioVisualization: React.FC<AudioVisualizationProps> = ({ beforeData, afterData }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <VisualizationChart data={beforeData} title="Before Processing" color="#F56565" />
        <VisualizationChart data={afterData} title="After Processing" color="#FFDF00" />
      </div>
      <div className="mt-4">
        <h4 className="text-lg font-semibold text-center text-gray-300 mb-2">Spectrogram</h4>
        <div className="bg-gray-800 rounded-lg p-4 text-center text-gray-500">
          <p>Spectrogram visualization placeholder</p>
          <img src="https://picsum.photos/seed/spectrogram/800/200" alt="Spectrogram placeholder" className="w-full h-auto mt-2 rounded opacity-50"/>
        </div>
      </div>
    </div>
  );
};

export default AudioVisualization;