export enum SignalType {
  AUDIO = 'audio',
  IMAGE = 'image',
  COMMUNICATION = 'communication',
  NONE = 'none',
}

export interface ProcessingMetrics {
  before: string;
  after: string;
}

export interface ProcessingResult {
  signalType: SignalType;
  beforeData: any;
  afterData: any;
  metrics: {
    snr?: ProcessingMetrics;
    psnr?: ProcessingMetrics;
    ssim?: ProcessingMetrics;
  };
  aiAnalysis: string;
  confidenceScore: number;
  lowConfidenceWarning?: string;
}
