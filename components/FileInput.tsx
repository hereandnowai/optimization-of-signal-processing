import React, { useState, useCallback } from 'react';
import { SignalType } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { AudioIcon } from './icons/AudioIcon';
import { ImageIcon } from './icons/ImageIcon';
import { CommIcon } from './icons/CommIcon';

interface FileInputProps {
  onFileChange: (file: File | null) => void;
  signalType: SignalType;
}

const FileInput: React.FC<FileInputProps> = ({ onFileChange, signalType }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileChange(e.dataTransfer.files[0]);
    }
  }, [onFileChange]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileChange(e.target.files[0]);
    } else {
      onFileChange(null);
    }
    // Reset the input value to allow re-uploading the same file
    e.target.value = '';
  };
  
  const SignalIcon = () => {
    switch (signalType) {
        case SignalType.AUDIO:
            return <AudioIcon className="w-16 h-16 text-[#FFDF00]" />;
        case SignalType.IMAGE:
            return <ImageIcon className="w-16 h-16 text-[#FFDF00]" />;
        case SignalType.COMMUNICATION:
            return <CommIcon className="w-16 h-16 text-[#FFDF00]" />;
        default:
            return <UploadIcon className="w-16 h-16 text-gray-500" />;
    }
  };

  return (
    <label
      htmlFor="file-upload"
      className={`relative block w-full border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors duration-300 ease-in-out ${
        isDragging ? 'border-[#FFDF00] bg-black/30' : 'border-gray-600 hover:border-[#FFDF00]'
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileSelect} accept=".wav,.mp3,.png,.jpg,.jpeg,.csv,.bin,.iq"/>
      <div className="flex flex-col items-center">
        <SignalIcon />
        <p className="mt-4 text-lg font-semibold text-white">
          Drag & Drop your file here
        </p>
        <p className="text-sm text-gray-400">or click to browse</p>
        <p className="mt-2 text-xs text-gray-500">
          Supported: WAV, MP3, PNG, JPG, CSV, BIN
        </p>
      </div>
    </label>
  );
};

export default FileInput;