import React, { useState, useCallback, useEffect } from 'react';
import { SignalType, ProcessingResult } from './types';
import { getFileSignalType } from './utils/fileUtils';
import { getProcessingAnalysis } from './services/geminiService';
import Header from './components/Header';
import FileInput from './components/FileInput';
import ControlPanel from './components/ControlPanel';
import Dashboard from './components/Dashboard';
import { Spinner } from './components/icons/Spinner';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [signalType, setSignalType] = useState<SignalType>(SignalType.NONE);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isRealtime, setIsRealtime] = useState<boolean>(false);
  const [processingResult, setProcessingResult] = useState<ProcessingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyExists, setApiKeyExists] = useState<boolean>(false);

  useEffect(() => {
    // This simulates checking for the existence of the API key in the environment.
    // In a real environment, `process.env.API_KEY` would be checked on the server-side,
    // but here we check it on the client for UI feedback.
    if (process.env.API_KEY && process.env.API_KEY.length > 0) {
      setApiKeyExists(true);
    }
  }, []);

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      const detectedType = getFileSignalType(selectedFile);
      if (detectedType === SignalType.NONE) {
        setError('Unsupported file type. Please upload an audio, image, or communication signal file.');
        setFile(null);
        setFilePreview(null);
        setSignalType(SignalType.NONE);
        setProcessingResult(null);
        return;
      }
      setError(null);
      setFile(selectedFile);
      setSignalType(detectedType);
      setProcessingResult(null); // Reset previous results
      if (detectedType === SignalType.IMAGE) {
        setFilePreview(URL.createObjectURL(selectedFile));
      } else {
        setFilePreview(null);
      }
    } else {
      setFile(null);
      setFilePreview(null);
      setSignalType(SignalType.NONE);
      setError(null);
      setProcessingResult(null);
    }
  };
  
  const generateMockWaveformData = (length: number, noise: number) => {
    return Array.from({ length }, (_, i) => ({
      x: i,
      y: parseFloat((Math.sin(i / 15) * 50 + (Math.random() - 0.5) * noise * 50).toFixed(2)),
    }));
  };

  const handleProcess = useCallback(async () => {
    if (!file || signalType === SignalType.NONE) {
      setError('Please select a valid file first.');
      return;
    }
    if (!apiKeyExists) {
        setError("API Key not found. This feature requires a configured Gemini API key to function.");
        return;
    }

    setIsProcessing(true);
    setError(null);
    setProcessingResult(null);

    const processingTime = isRealtime ? 80 : 1500;

    try {
      const aiAnalysisPromise = getProcessingAnalysis(signalType, isRealtime);
      
      const timeoutPromise = new Promise(resolve => setTimeout(resolve, processingTime));
      
      const [aiAnalysis] = await Promise.all([aiAnalysisPromise, timeoutPromise]);

      let result: Omit<ProcessingResult, 'confidenceScore' | 'lowConfidenceWarning'> & { confidenceScore?: number; lowConfidenceWarning?: string };

      const baseConfidence = isRealtime ? 0.75 : 0.9;
      const confidenceScore = parseFloat((baseConfidence + (Math.random() - 0.5) * 0.2).toFixed(2));


      switch (signalType) {
        case SignalType.AUDIO:
          result = {
            signalType,
            beforeData: generateMockWaveformData(200, 0.8),
            afterData: generateMockWaveformData(200, 0.1),
            metrics: { snr: { before: '10 dB', after: '28 dB' } },
            aiAnalysis,
          };
          break;
        case SignalType.IMAGE:
          result = {
            signalType,
            beforeData: filePreview,
            afterData: `https://picsum.photos/seed/${file.name}/800/600`,
            metrics: { 
              psnr: { before: '25 dB', after: '42 dB' },
              ssim: { before: '0.82', after: '0.97' },
            },
            aiAnalysis,
          };
          break;
        case SignalType.COMMUNICATION:
          result = {
            signalType,
            beforeData: generateMockWaveformData(200, 1.2),
            afterData: generateMockWaveformData(200, 0.2),
            metrics: { snr: { before: '5 dB', after: '22 dB' } },
            aiAnalysis,
          };
          break;
        default:
          throw new Error('Invalid signal type for processing.');
      }
      
      const finalResult: ProcessingResult = {...result, confidenceScore};
      if (confidenceScore < 0.75) {
        finalResult.lowConfidenceWarning = "Confidence is low. Results may be suboptimal due to unusual noise patterns or signal characteristics."
      }

      setProcessingResult(finalResult);

    } catch (e: any) {
      setError(`Processing failed: ${e.message}`);
    } finally {
      setIsProcessing(false);
    }
  }, [file, signalType, isRealtime, filePreview, apiKeyExists]);

  return (
    <div className="min-h-screen bg-[#004040] text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        {!apiKeyExists && (
            <div className="w-full max-w-4xl p-4 mb-6 bg-red-900/50 border border-red-700 rounded-lg text-center">
                <p className="font-bold">Configuration Alert</p>
                <p className="text-sm text-red-300">A Gemini API key is not configured. AI analysis is disabled.</p>
            </div>
        )}
        <div className="w-full max-w-4xl bg-[#002B2B]/60 rounded-2xl shadow-2xl ring-1 ring-[#FFDF00]/20 backdrop-blur-lg">
          <div className="p-6 md:p-8 border-b border-[#FFDF00]/20">
            <h2 className="text-2xl font-bold text-white mb-4">1. Upload Signal</h2>
            <FileInput onFileChange={handleFileChange} signalType={signalType} />
          </div>

          {file && (
            <div className="p-6 md:p-8 border-b border-[#FFDF00]/20">
              <h2 className="text-2xl font-bold text-white mb-4">2. Configure & Process</h2>
              <ControlPanel
                isProcessing={isProcessing}
                isRealtime={isRealtime}
                onProcess={handleProcess}
                onToggleRealtime={setIsRealtime}
              />
            </div>
          )}

          {isProcessing && (
            <div className="flex flex-col items-center justify-center p-16">
              <Spinner />
              <p className="mt-4 text-lg text-[#FFDF00] animate-pulse">AI is optimizing your signal...</p>
            </div>
          )}
          
          {error && (
            <div className="m-6 p-4 bg-red-900/50 border border-red-700 rounded-lg text-center">
                <p className="font-bold text-red-300">{error}</p>
            </div>
          )}

          {processingResult && !isProcessing && (
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-4">3. Analysis & Results</h2>
              <Dashboard result={processingResult} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
