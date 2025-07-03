import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MapPin, Play, Pause, Square, Volume2, Clock, BookOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient';
import { useTranslation } from '@/lib/translationSystem';

interface StoryData {
  title: string;
  content: string;
  category: 'legend' | 'history' | 'facts';
  duration: number;
  sources: string[];
}

interface VoiceOption {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
}

// Language-specific voice options
const VOICE_OPTIONS: Record<string, VoiceOption[]> = {
  'en': [
    { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam (Male)', gender: 'male', accent: 'American English' },
    { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Male)', gender: 'male', accent: 'British English' },
    { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella (Female)', gender: 'female', accent: 'American English' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Female)', gender: 'female', accent: 'American English' },
  ],
  'vi': [
    { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Nam - Giọng Trung Tính)', gender: 'male', accent: 'Giọng Trung Tính' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Nữ - Giọng Trung Tính)', gender: 'female', accent: 'Giọng Trung Tính' },
  ],
  'zh': [
    { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (男性 - 中性口音)', gender: 'male', accent: '中性口音' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (女性 - 中性口音)', gender: 'female', accent: '中性口音' },
  ],
  'es': [
    { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Masculino - Acento Neutro)', gender: 'male', accent: 'Acento Neutro' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Femenino - Acento Neutro)', gender: 'female', accent: 'Acento Neutro' },
  ],
  'fr': [
    { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Homme - Accent Neutre)', gender: 'male', accent: 'Accent Neutre' },
    { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Femme - Accent Neutre)', gender: 'female', accent: 'Accent Neutre' },
  ]
};

export default function LocationStoryTeller() {
  const [location, setLocation] = useState('');
  const [selectedVoice, setSelectedVoice] = useState('');
  const [storyData, setStoryData] = useState<StoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  
  const { toast } = useToast();
  const { language, t } = useTranslation();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrl = useRef<string | null>(null);

  // Initialize voice when language changes
  useEffect(() => {
    const currentVoices = VOICE_OPTIONS[language] || VOICE_OPTIONS['en'];
    if (currentVoices && currentVoices.length > 0) {
      setSelectedVoice(currentVoices[0].id);
    }
  }, [language]);

  useEffect(() => {
    // Cleanup audio URL when component unmounts
    return () => {
      if (audioUrl.current) {
        URL.revokeObjectURL(audioUrl.current);
      }
    };
  }, []);

  const fetchLocationStory = async () => {
    if (!location.trim()) {
      toast({
        title: "Location Required",
        description: "Please enter a location to discover its stories.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Get current auth session
      if (!supabase) {
        throw new Error('Authentication not available');
      }
      
      const { data: { session } } = await supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const response = await fetch('/api/location-stories', {
        method: 'POST',
        headers,
        body: JSON.stringify({ 
          location: location.trim(),
          language: language,
          maxDuration: 180 // 3 minutes maximum
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch story: ${response.statusText}`);
      }

      const data = await response.json();
      setStoryData(data);
      setCurrentPosition(0);
      
      toast({
        title: "Story Loaded",
        description: `Found ${data.category} about ${location}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load story');
      toast({
        title: "Error",
        description: "Could not load story for this location. Please try another location.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateAudio = async () => {
    if (!storyData) return;

    setIsGeneratingAudio(true);
    
    try {
      if (!supabase) {
        throw new Error('Authentication not available');
      }
      
      const { data: { session } } = await supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const response = await fetch('/api/elevenlabs/synthesize', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text: storyData.content,
          voice_id: selectedVoice,
          language: language
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate audio');
      }

      const audioBlob = await response.blob();
      
      // Clean up previous URL
      if (audioUrl.current) {
        URL.revokeObjectURL(audioUrl.current);
      }
      
      audioUrl.current = URL.createObjectURL(audioBlob);
      
      // Create audio element
      if (audioRef.current) {
        audioRef.current.src = audioUrl.current;
      } else {
        audioRef.current = new Audio(audioUrl.current);
        
        audioRef.current.onended = () => {
          setIsPlaying(false);
          setCurrentPosition(0);
        };

        audioRef.current.onerror = () => {
          setIsPlaying(false);
          toast({
            title: "Playback Error",
            description: "Unable to play the audio. Please try again.",
            variant: "destructive",
          });
        };

        audioRef.current.ontimeupdate = () => {
          if (audioRef.current) {
            setCurrentPosition(audioRef.current.currentTime);
          }
        };
      }

      toast({
        title: "Audio Ready",
        description: "High-quality AI voice generated successfully!",
      });

    } catch (error) {
      console.error('Error generating audio:', error);
      toast({
        title: "Audio Generation Failed",
        description: "Unable to generate AI voice. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const playStory = async () => {
    if (!storyData) return;

    if (isPlaying) {
      pauseStory();
      return;
    }

    // Generate audio if not already generated
    if (!audioRef.current || !audioUrl.current) {
      await generateAudio();
      if (!audioRef.current) return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        title: "Playback Error",
        description: "Unable to play the audio. Please try again.",
        variant: "destructive",
      });
    }
  };

  const pauseStory = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const stopStory = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentPosition(0);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'legend':
        return '🏛️';
      case 'history':
        return '📚';
      case 'facts':
        return '💡';
      default:
        return '📖';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'legend':
        return 'bg-purple-100 text-purple-800';
      case 'history':
        return 'bg-blue-100 text-blue-800';
      case 'facts':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            Location Story Teller
          </CardTitle>
          <p className="text-gray-600">
            Discover authentic legends, history, and fascinating facts about any location.
            Enter a place name to hear its real stories narrated in your preferred voice.
          </p>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant="outline" className="text-xs">
              Language: {language.toUpperCase()}
            </Badge>
            <Badge variant="outline" className="text-xs">
              AI Voice: ElevenLabs
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Location Input */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <label className="text-sm font-medium">Location</label>
              </div>
              <Input
                placeholder="Enter a location (e.g., 'Eiffel Tower', 'Machu Picchu', 'Central Park')"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchLocationStory()}
              />
            </div>
            <div className="sm:w-64">
              <div className="flex items-center gap-2 mb-2">
                <Volume2 className="w-4 h-4 text-gray-500" />
                <label className="text-sm font-medium">Voice</label>
              </div>
              <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                <SelectTrigger>
                  <SelectValue placeholder="Select voice" />
                </SelectTrigger>
                <SelectContent>
                  {(VOICE_OPTIONS[language] || VOICE_OPTIONS['en']).map((voice) => (
                    <SelectItem key={voice.id} value={voice.id}>
                      {voice.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button 
                onClick={fetchLocationStory}
                disabled={isLoading || !location.trim()}
                className="w-full sm:w-auto"
              >
                {isLoading ? 'Searching...' : 'Discover Stories'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-red-800">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Story Display */}
      {storyData && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="flex items-center gap-3">
                  <span className="text-2xl">{getCategoryIcon(storyData.category)}</span>
                  {storyData.title}
                </CardTitle>
                <div className="flex items-center gap-3 mt-2">
                  <Badge className={getCategoryColor(storyData.category)}>
                    {storyData.category.charAt(0).toUpperCase() + storyData.category.slice(1)}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    ~{Math.ceil(storyData.duration / 60)} min read
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Audio Controls */}
            <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">ElevenLabs AI Voice</span>
              </div>
              
              <Button
                onClick={generateAudio}
                disabled={isGeneratingAudio}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                {isGeneratingAudio ? 'Generating...' : 'Generate Audio'}
              </Button>
              
              <Button
                onClick={playStory}
                variant={isPlaying ? "secondary" : "default"}
                size="sm"
                className="flex items-center gap-2"
                disabled={!audioUrl.current && !isGeneratingAudio}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Play Story
                  </>
                )}
              </Button>
              <Button
                onClick={stopStory}
                variant="outline"
                size="sm"
                disabled={!isPlaying}
                className="flex items-center gap-2"
              >
                <Square className="w-4 h-4" />
                Stop
              </Button>
              <div className="text-sm text-gray-600">
                Voice: {(VOICE_OPTIONS[language] || VOICE_OPTIONS['en']).find(v => v.id === selectedVoice)?.name}
              </div>
            </div>

            {/* Story Content */}
            <div className="prose max-w-none">
              <div className="text-gray-800 leading-relaxed whitespace-pre-line">
                {storyData.content}
              </div>
            </div>

            {/* Sources */}
            {storyData.sources && storyData.sources.length > 0 && (
              <div className="mt-6 pt-4 border-t">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Sources:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {storyData.sources.map((source, index) => (
                    <li key={index}>• {source}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Usage Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <h3 className="font-medium text-blue-900 mb-2">Tips for Best Results:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Be specific with location names (e.g., "Tower of London" vs "tower")</li>
            <li>• Include city or country for common place names</li>
            <li>• Try famous landmarks, historical sites, or cultural locations</li>
            <li>• All stories are based on authentic historical records and cultural sources</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}