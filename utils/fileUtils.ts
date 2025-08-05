
import { SignalType } from '../types';

export const getFileSignalType = (file: File): SignalType => {
  const extension = file.name.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'wav':
    case 'mp3':
      return SignalType.AUDIO;
    case 'png':
    case 'jpg':
    case 'jpeg':
      return SignalType.IMAGE;
    case 'csv':
    case 'bin':
    case 'iq':
      return SignalType.COMMUNICATION;
    default:
      return SignalType.NONE;
  }
};
