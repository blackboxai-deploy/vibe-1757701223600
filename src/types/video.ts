export interface VideoGenerationRequest {
  prompt: string;
  duration: '5s' | '10s' | '15s';
  aspectRatio: '16:9' | '9:16' | '1:1';
  style: 'cinematic' | 'natural' | 'artistic' | 'documentary';
  quality: 'hd' | 'standard';
}

export interface VideoGenerationResponse {
  success: boolean;
  videoUrl?: string;
  error?: string;
  generationId?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
}

export interface GenerationHistoryItem {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnailUrl?: string;
  timestamp: number;
  duration: string;
  aspectRatio: string;
  style: string;
  status: 'completed' | 'failed';
}

export interface VideoGenerationStatus {
  isGenerating: boolean;
  progress: number;
  message: string;
  error?: string;
}