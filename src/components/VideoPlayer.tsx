"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface VideoPlayerProps {
  videoUrl: string;
  prompt: string;
  duration: string;
  aspectRatio: string;
  style: string;
  onDownload?: () => void;
}

export default function VideoPlayer({
  videoUrl,
  prompt,
  duration,
  aspectRatio,
  style,
  onDownload
}: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleVideoLoad = () => {
    setIsLoading(false);
    setError(false);
  };

  const handleVideoError = () => {
    setIsLoading(false);
    setError(true);
  };

  const handleDownload = async () => {
    if (!videoUrl) return;
    
    try {
      const response = await fetch(videoUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-video-${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      onDownload?.();
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Generated Video</CardTitle>
        <CardDescription className="line-clamp-2">
          {prompt}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Video Container */}
        <div className="relative bg-black rounded-lg overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-sm text-slate-600">Loading video...</p>
              </div>
            </div>
          )}
          
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">⚠️</span>
                </div>
                <p className="text-sm text-slate-600">Failed to load video</p>
              </div>
            </div>
          )}

          <video
            src={videoUrl}
            controls
            className="w-full h-auto"
            onLoadedData={handleVideoLoad}
            onError={handleVideoError}
            preload="metadata"
            style={{
              aspectRatio: aspectRatio === "16:9" ? "16/9" : 
                          aspectRatio === "9:16" ? "9/16" : "1/1"
            }}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video Info */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{duration}</Badge>
          <Badge variant="secondary">{aspectRatio}</Badge>
          <Badge variant="secondary">{style}</Badge>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button 
            onClick={handleDownload}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            Download Video
          </Button>
          <Button 
            variant="outline"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'AI Generated Video',
                  text: prompt,
                  url: videoUrl,
                });
              } else {
                // Fallback: copy URL to clipboard
                navigator.clipboard.writeText(videoUrl);
              }
            }}
            className="px-6"
          >
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}