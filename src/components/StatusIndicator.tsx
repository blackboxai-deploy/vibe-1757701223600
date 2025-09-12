"use client";

import { VideoGenerationStatus } from "@/types/video";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StatusIndicatorProps {
  status: VideoGenerationStatus;
}

export default function StatusIndicator({ status }: StatusIndicatorProps) {
  if (!status.isGenerating && !status.error) {
    return null;
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="p-6">
        {status.isGenerating ? (
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                <h3 className="font-semibold text-blue-800">Generating Video</h3>
              </div>
              <Badge variant="secondary">{status.progress}%</Badge>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${status.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600 text-center">{status.message}</p>
            </div>

            {/* Estimated Time */}
            <div className="text-xs text-slate-500 text-center">
              {status.progress < 20 ? "Initializing generation..." :
               status.progress < 50 ? "Processing your prompt..." :
               status.progress < 80 ? "Rendering video frames..." :
               "Finalizing video..."}
            </div>

            {/* Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-700">
                💡 <strong>Tip:</strong> Video generation typically takes 5-15 minutes depending on duration and complexity.
              </p>
            </div>
          </div>
        ) : status.error ? (
          <div className="space-y-3">
            {/* Error Header */}
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <h3 className="font-semibold text-red-800">Generation Failed</h3>
            </div>

            {/* Error Message */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-700 mb-2">
                <strong>Error:</strong> {status.error}
              </p>
              <div className="text-xs text-red-600">
                <p className="mb-1">Common solutions:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Try a different prompt or simplify the description</li>
                  <li>Check your internet connection</li>
                  <li>Wait a moment and try again</li>
                  <li>Ensure your prompt follows content guidelines</li>
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}