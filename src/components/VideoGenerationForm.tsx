"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { VideoGenerationRequest, VideoGenerationStatus } from "@/types/video";

interface VideoGenerationFormProps {
  onGenerate: (request: VideoGenerationRequest) => Promise<void>;
  status: VideoGenerationStatus;
}

export default function VideoGenerationForm({ onGenerate, status }: VideoGenerationFormProps) {
  const [formData, setFormData] = useState<VideoGenerationRequest>({
    prompt: "",
    duration: "10s",
    aspectRatio: "16:9",
    style: "cinematic",
    quality: "hd"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.prompt.trim() || status.isGenerating) return;
    await onGenerate(formData);
  };

  const isDisabled = status.isGenerating || !formData.prompt.trim();

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Generate AI Video</CardTitle>
        <CardDescription className="text-center">
          Describe your vision and watch it come to life
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Prompt Input */}
          <div className="space-y-2">
            <Label htmlFor="prompt" className="text-sm font-medium">
              Video Description
            </Label>
            <Textarea
              id="prompt"
              placeholder="Describe the video you want to create... (e.g., 'A serene sunset over a mountain lake with gentle waves')"
              value={formData.prompt}
              onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              className="min-h-[100px] resize-none"
              disabled={status.isGenerating}
            />
            <div className="text-xs text-slate-500">
              {formData.prompt.length}/500 characters
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Duration */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Duration</Label>
              <Select
                value={formData.duration}
                onValueChange={(value: "5s" | "10s" | "15s") =>
                  setFormData({ ...formData, duration: value })
                }
                disabled={status.isGenerating}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5s">5 seconds</SelectItem>
                  <SelectItem value="10s">10 seconds</SelectItem>
                  <SelectItem value="15s">15 seconds</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Aspect Ratio</Label>
              <Select
                value={formData.aspectRatio}
                onValueChange={(value: "16:9" | "9:16" | "1:1") =>
                  setFormData({ ...formData, aspectRatio: value })
                }
                disabled={status.isGenerating}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                  <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                  <SelectItem value="1:1">1:1 (Square)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Style */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Style</Label>
              <Select
                value={formData.style}
                onValueChange={(value: "cinematic" | "natural" | "artistic" | "documentary") =>
                  setFormData({ ...formData, style: value })
                }
                disabled={status.isGenerating}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cinematic">Cinematic</SelectItem>
                  <SelectItem value="natural">Natural</SelectItem>
                  <SelectItem value="artistic">Artistic</SelectItem>
                  <SelectItem value="documentary">Documentary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quality */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Quality</Label>
              <Select
                value={formData.quality}
                onValueChange={(value: "hd" | "standard") =>
                  setFormData({ ...formData, quality: value })
                }
                disabled={status.isGenerating}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hd">HD Quality</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Status Display */}
          {status.isGenerating && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-blue-800">Generating Video...</span>
                <Badge variant="secondary">{status.progress}%</Badge>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${status.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-blue-700">{status.message}</p>
            </div>
          )}

          {/* Error Display */}
          {status.error && (
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <p className="text-red-700 font-medium">Generation Failed</p>
              <p className="text-sm text-red-600 mt-1">{status.error}</p>
            </div>
          )}

          {/* Generate Button */}
          <Button
            type="submit"
            disabled={isDisabled}
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {status.isGenerating ? "Generating..." : "Generate Video"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}