"use client";

import { useState } from "react";
import VideoGenerationForm from "@/components/VideoGenerationForm";
import VideoPlayer from "@/components/VideoPlayer";
import GenerationHistory from "@/components/GenerationHistory";
import StatusIndicator from "@/components/StatusIndicator";
import { VideoGenerationRequest, VideoGenerationStatus, GenerationHistoryItem } from "@/types/video";

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState<{
    url: string;
    prompt: string;
    duration: string;
    aspectRatio: string;
    style: string;
  } | null>(null);
  
  const [status, setStatus] = useState<VideoGenerationStatus>({
    isGenerating: false,
    progress: 0,
    message: "",
    error: undefined
  });

  // Simulate progress updates during generation
  const updateProgress = (targetProgress: number, message: string) => {
    const interval = setInterval(() => {
      setStatus(prev => {
        if (prev.progress >= targetProgress) {
          clearInterval(interval);
          return prev;
        }
        return {
          ...prev,
          progress: Math.min(prev.progress + Math.random() * 3, targetProgress),
          message
        };
      });
    }, 300);
  };

  const handleGenerate = async (request: VideoGenerationRequest) => {
    setStatus({
      isGenerating: true,
      progress: 0,
      message: "Initializing video generation...",
      error: undefined
    });

    try {
      // Start progress simulation
      updateProgress(10, "Connecting to AI service...");
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      updateProgress(25, "Processing your prompt...");
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      updateProgress(40, "Generating video frames...");

      // Make API call
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to generate video');
      }

      // Complete progress
      updateProgress(90, "Finalizing video...");
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStatus({
        isGenerating: false,
        progress: 100,
        message: "Video generated successfully!",
        error: undefined
      });

      // Set current video
      setCurrentVideo({
        url: result.videoUrl,
        prompt: request.prompt,
        duration: request.duration,
        aspectRatio: request.aspectRatio,
        style: request.style
      });

      // Add to history
      const historyItem: GenerationHistoryItem = {
        id: result.generationId || `gen_${Date.now()}`,
        prompt: request.prompt,
        videoUrl: result.videoUrl,
        timestamp: Date.now(),
        duration: request.duration,
        aspectRatio: request.aspectRatio,
        style: request.style,
        status: 'completed'
      };

      // Add to history via global function
      if ((window as any).addToVideoHistory) {
        (window as any).addToVideoHistory(historyItem);
      }

    } catch (error) {
      setStatus({
        isGenerating: false,
        progress: 0,
        message: "",
        error: error instanceof Error ? error.message : "An unexpected error occurred"
      });
    }
  };

  const handleSelectFromHistory = (item: GenerationHistoryItem) => {
    setCurrentVideo({
      url: item.videoUrl,
      prompt: item.prompt,
      duration: item.duration,
      aspectRatio: item.aspectRatio,
      style: item.style
    });
    
    setStatus({
      isGenerating: false,
      progress: 100,
      message: "Video loaded from history",
      error: undefined
    });
  };

  const handleDownload = () => {
    // Could add download tracking here
    console.log('Video downloaded');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI Video Generation
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Transform your ideas into stunning videos using advanced AI technology. 
          Simply describe your vision and watch it come to life.
        </p>
        <div className="flex justify-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            High Quality
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Multiple Formats
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            Fast Generation
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Generation Form and Video Player */}
        <div className="lg:col-span-2 space-y-8">
          {/* Status Indicator */}
          <StatusIndicator status={status} />
          
          {/* Video Generation Form */}
          <VideoGenerationForm onGenerate={handleGenerate} status={status} />
          
          {/* Video Player */}
          {currentVideo && (
            <VideoPlayer
              videoUrl={currentVideo.url}
              prompt={currentVideo.prompt}
              duration={currentVideo.duration}
              aspectRatio={currentVideo.aspectRatio}
              style={currentVideo.style}
              onDownload={handleDownload}
            />
          )}
        </div>

        {/* Sidebar - Generation History */}
        <div className="lg:col-span-1">
          <GenerationHistory onSelectVideo={handleSelectFromHistory} />
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
        <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎬</span>
          </div>
          <h3 className="font-semibold text-blue-900 mb-2">Professional Quality</h3>
          <p className="text-sm text-blue-700">
            Generate high-definition videos with cinematic quality using state-of-the-art AI models.
          </p>
        </div>
        
        <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <h3 className="font-semibold text-purple-900 mb-2">Fast Generation</h3>
          <p className="text-sm text-purple-700">
            Create videos in minutes, not hours. Our optimized pipeline delivers results quickly.
          </p>
        </div>
        
        <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎨</span>
          </div>
          <h3 className="font-semibold text-green-900 mb-2">Creative Control</h3>
          <p className="text-sm text-green-700">
            Choose from multiple styles, aspect ratios, and durations to match your vision.
          </p>
        </div>
      </div>
    </div>
  );
}