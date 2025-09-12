"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GenerationHistoryItem } from "@/types/video";

interface GenerationHistoryProps {
  onSelectVideo: (item: GenerationHistoryItem) => void;
}

export default function GenerationHistory({ onSelectVideo }: GenerationHistoryProps) {
  const [history, setHistory] = useState<GenerationHistoryItem[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Load history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('videoGenerationHistory');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        setHistory(parsedHistory);
      } catch (error) {
        console.error('Failed to parse history from localStorage:', error);
      }
    }
  }, []);

  // Save new video to history
  const addToHistory = (item: GenerationHistoryItem) => {
    const newHistory = [item, ...history.slice(0, 9)]; // Keep last 10 items
    setHistory(newHistory);
    localStorage.setItem('videoGenerationHistory', JSON.stringify(newHistory));
  };

  // Clear all history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('videoGenerationHistory');
  };

  // Make addToHistory available globally for the main component
  useEffect(() => {
    (window as any).addToVideoHistory = addToHistory;
    return () => {
      delete (window as any).addToVideoHistory;
    };
  }, [history]);

  if (history.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg">Generation History</CardTitle>
          <CardDescription>Your generated videos will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-slate-500">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🎬</span>
            </div>
            <p className="text-sm">No videos generated yet</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Generation History</CardTitle>
            <CardDescription>{history.length} video{history.length !== 1 ? 's' : ''} generated</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              {isCollapsed ? 'Show' : 'Hide'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearHistory}
              className="text-red-600 hover:text-red-700"
            >
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {!isCollapsed && (
        <CardContent>
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {history.map((item) => (
                <Card
                  key={item.id}
                  className="p-3 hover:shadow-md transition-shadow cursor-pointer border-slate-200"
                  onClick={() => onSelectVideo(item)}
                >
                  <div className="flex gap-3">
                    {/* Video Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-12 bg-slate-200 rounded-md overflow-hidden">
                        {item.thumbnailUrl ? (
                          <img
                            src={item.thumbnailUrl}
                            alt="Video thumbnail"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                              (e.target as HTMLImageElement).nextElementSibling!.classList.remove('hidden');
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                            <span className="text-xs text-slate-600">🎬</span>
                          </div>
                        )}
                        <div className="hidden w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                          <span className="text-xs text-slate-600">🎬</span>
                        </div>
                      </div>
                    </div>

                    {/* Video Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-2 mb-1">
                        {item.prompt}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {item.duration}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.aspectRatio}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.style}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">
                        {new Date(item.timestamp).toLocaleDateString()} at{' '}
                        {new Date(item.timestamp).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex-shrink-0">
                      <Badge
                        variant={item.status === 'completed' ? 'default' : 'destructive'}
                        className="text-xs"
                      >
                        {item.status === 'completed' ? '✓' : '✗'}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      )}
    </Card>
  );
}