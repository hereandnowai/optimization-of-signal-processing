import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface CommVisualizationProps {
  beforeData: any[];
  afterData: any[];
}

const VisualizationChart: React.FC<{ data: any[], title: string, color: string }> = ({ data, title, color }) => (
    <div className="w-full">
        <h4 className="text-lg font-semibold text-center text-gray-300 mb-2">{title}</h4>
        <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="x" stroke="#A0AEC0" label={{ value: 'Time/Sample', position: 'insideBottomRight', offset: -5, fill: '#718096' }} />
                <YAxis stroke="#A0AEC0" label={{ value: 'Amplitude', angle: -90, position: 'insideLeft', fill: '#718096' }}/>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
                    labelStyle={{ color: '#E2E8F0' }}
                />
                <Legend verticalAlign="top" height={36}/>
                <Line type="monotone" dataKey="y" name="Signal" stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
);


const CommVisualization: React.FC<CommVisualizationProps> = ({ beforeData, afterData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <VisualizationChart data={beforeData} title="Before Processing" color="#ED8936" />
      <VisualizationChart data={afterData} title="After Processing" color="#FFDF00" />
    </div>
  );
};

export default CommVisualization;