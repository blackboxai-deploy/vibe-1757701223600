import { NextRequest, NextResponse } from 'next/server';
import { VideoGenerationRequest, VideoGenerationResponse } from '@/types/video';

export async function POST(request: NextRequest) {
  try {
    const body: VideoGenerationRequest = await request.json();
    const { prompt, duration, aspectRatio, style, quality } = body;

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json<VideoGenerationResponse>({
        success: false,
        error: 'Prompt is required',
        status: 'failed'
      }, { status: 400 });
    }

    // Enhanced prompt with style and quality parameters
    const enhancedPrompt = `Create a ${quality === 'hd' ? 'high-definition' : 'standard quality'} ${duration} video in ${aspectRatio} aspect ratio with ${style} style: ${prompt}. Ensure smooth motion, good lighting, and professional cinematography.`;

    // Call the custom AI endpoint with Replicate Veo-3 model
    const aiResponse = await fetch('https://oi-server.onrender.com/chat/completions', {
      method: 'POST',
      headers: {
        'customerId': 'cus_Szde3rnRXMofEO',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer xxx',
      },
      body: JSON.stringify({
        model: 'replicate/google/veo-3',
        messages: [
          {
            role: 'user',
            content: enhancedPrompt
          }
        ]
      })
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API Error:', errorText);
      return NextResponse.json<VideoGenerationResponse>({
        success: false,
        error: `Video generation failed: ${aiResponse.status} ${aiResponse.statusText}`,
        status: 'failed'
      }, { status: 500 });
    }

    const aiResult = await aiResponse.json();
    
    // Extract video URL from the response
    let videoUrl = '';
    if (aiResult.choices && aiResult.choices[0] && aiResult.choices[0].message) {
      const content = aiResult.choices[0].message.content;
      // The video URL should be in the response content
      videoUrl = content.trim();
    }

    if (!videoUrl) {
      return NextResponse.json<VideoGenerationResponse>({
        success: false,
        error: 'No video URL received from AI service',
        status: 'failed'
      }, { status: 500 });
    }

    return NextResponse.json<VideoGenerationResponse>({
      success: true,
      videoUrl,
      generationId: `gen_${Date.now()}`,
      status: 'completed'
    });

  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json<VideoGenerationResponse>({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      status: 'failed'
    }, { status: 500 });
  }
}