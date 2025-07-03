import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MapPin, Play, Pause, Square, Volume2, Clock, BookOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient';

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

const VOICE_OPTIONS: VoiceOption[] = [
  { id: 'en-US-male-1', name: 'David (American)', gender: 'male', accent: 'American English' },
  { id: 'en-US-female-1', name: 'Sarah (American)', gender: 'female', accent: 'American English' },
  { id: 'en-GB-male-1', name: 'James (British)', gender: 'male', accent: 'British English' },
  { id: 'en-GB-female-1', name: 'Emma (British)', gender: 'female', accent: 'British English' },
  { id: 'en-AU-female-1', name: 'Sophie (Australian)', gender: 'female', accent: 'Australian English' },
];

export default function LocationStoryTeller() {
  const [location, setLocation] = useState('');
  const [selectedVoice, setSelectedVoice] = useState(VOICE_OPTIONS[0].id);
  const [storyData, setStoryData] = useState<StoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const { toast } = useToast();
  const speechSynthesis = useRef<SpeechSynthesis | null>(null);
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      speechSynthesis.current = window.speechSynthesis;
    }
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

  const playStory = () => {
    if (!storyData || !speechSynthesis.current) return;

    if (isPlaying) {
      pauseStory();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(storyData.content);
    
    // Set voice based on selection
    const voices = speechSynthesis.current.getVoices();
    const selectedVoiceObj = voices.find(voice => 
      voice.name.toLowerCase().includes(selectedVoice.split('-')[2]) ||
      voice.lang.includes(selectedVoice.split('-')[0] + '-' + selectedVoice.split('-')[1])
    );
    
    if (selectedVoiceObj) {
      utterance.voice = selectedVoiceObj;
    }

    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setCurrentPosition(0);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      toast({
        title: "Playback Error",
        description: "Could not play audio. Please try again.",
        variant: "destructive",
      });
    };

    currentUtterance.current = utterance;
    speechSynthesis.current.speak(utterance);
  };

  const pauseStory = () => {
    if (speechSynthesis.current) {
      speechSynthesis.current.pause();
      setIsPlaying(false);
    }
  };

  const stopStory = () => {
    if (speechSynthesis.current) {
      speechSynthesis.current.cancel();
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
                  {VOICE_OPTIONS.map((voice) => (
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
            <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-lg">
              <Button
                onClick={playStory}
                variant={isPlaying ? "secondary" : "default"}
                size="sm"
                className="flex items-center gap-2"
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
                Voice: {VOICE_OPTIONS.find(v => v.id === selectedVoice)?.name}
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