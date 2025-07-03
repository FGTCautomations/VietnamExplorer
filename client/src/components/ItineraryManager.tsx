import React, { useState, useCallback, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Upload, 
  FileText, 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  Loader2,
  Trash2,
  Eye
} from 'lucide-react';
import { useTranslation } from '@/lib/translationSystem';
import { useLocation } from 'wouter';
import { apiRequest } from '@/lib/queryClient';
import { supabase } from '@/lib/supabaseClient';

interface PdfItinerary {
  id: number;
  filename: string;
  originalName: string;
  tripTitle?: string;
  startDate?: string;
  endDate?: string;
  destination?: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
  parsedData?: any;
}

interface ItineraryReminder {
  id: number;
  reminderDate: string;
  reminderTime?: string;
  title: string;
  description?: string;
  type: string;
  relatedId?: number;
  relatedType?: string;
  location?: string;
  isCompleted: boolean;
  isDailyReminder: boolean;
}

export default function ItineraryManager() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const queryClient = useQueryClient();

  // Fetch user's PDF itineraries
  const { data: itineraries = [], isLoading: loadingItineraries } = useQuery<PdfItinerary[]>({
    queryKey: ['/api/itinerary/pdf'],
    staleTime: 2 * 60 * 1000
  });

  // Fetch all reminders and filter by selected date
  const { data: allReminders = [], isLoading: loadingReminders } = useQuery<ItineraryReminder[]>({
    queryKey: ['/api/reminders'],
    staleTime: 2 * 60 * 1000
  });

  // Filter reminders for the selected date
  const reminders = useMemo(() => {
    return allReminders.filter(reminder => reminder.reminderDate === selectedDate);
  }, [allReminders, selectedDate]);

  // Fetch today's reminders
  const { data: todayReminders = [] } = useQuery<ItineraryReminder[]>({
    queryKey: ['/api/reminders/today'],
    staleTime: 2 * 60 * 1000
  });

  // Upload PDF mutation
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('pdf', file);
      
      // Get auth headers
      const authHeaders: Record<string, string> = {};
      if (supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.access_token) {
            authHeaders['Authorization'] = `Bearer ${session.access_token}`;
          }
        } catch (error) {
          console.error('Error getting auth headers:', error);
        }
      }
      
      const response = await fetch('/api/itinerary/upload', {
        method: 'POST',
        headers: authHeaders,
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary/pdf'] });
      setUploadFile(null);
    }
  });

  // Mark reminder complete mutation
  const completeReminderMutation = useMutation({
    mutationFn: (reminderId: number) => 
      apiRequest('PATCH', `/api/reminders/${reminderId}/complete`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reminders'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reminders/today'] });
    }
  });

  // Delete itinerary mutation
  const deleteItineraryMutation = useMutation({
    mutationFn: async (itineraryId: number) => {
      const response = await apiRequest('DELETE', `/api/itinerary/pdf/${itineraryId}`);
      return response.json();
    },
    onSuccess: () => {
      // Force complete cache refresh
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary/pdf'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reminders'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reminders/today'] });
      // Remove from cache immediately
      queryClient.removeQueries({ queryKey: ['/api/itinerary/pdf'] });
      queryClient.removeQueries({ queryKey: ['/api/reminders'] });
      // Force immediate refetch
      setTimeout(() => {
        queryClient.refetchQueries({ queryKey: ['/api/itinerary/pdf'] });
      }, 100);
    }
  });

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setUploadFile(file);
    } else {
      alert('Please select a PDF file');
    }
  }, []);

  const handleUpload = useCallback(() => {
    if (uploadFile) {
      uploadMutation.mutate(uploadFile);
    }
  }, [uploadFile, uploadMutation]);

  const handleReminderClick = useCallback((reminder: ItineraryReminder) => {
    if (reminder.relatedId && reminder.relatedType) {
      // Navigate to the related content
      switch (reminder.relatedType) {
        case 'attraction':
          setLocation(`/attraction/${reminder.relatedId}`);
          break;
        case 'restaurant':
          // Open restaurant modal - you'd need to implement this
          console.log('Open restaurant modal for:', reminder.relatedId);
          break;
        case 'destination':
          setLocation(`/destination/${reminder.relatedId}`);
          break;
      }
    }
  }, [setLocation]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing':
        return <Badge className="bg-yellow-100 text-yellow-800"><Loader2 className="w-3 h-3 mr-1 animate-spin" />Processing</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const formatTime = (time?: string) => {
    if (!time) return '';
    return time.substring(0, 5); // HH:MM format
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Itinerary Manager
        </h1>
        <p className="text-gray-600">
          Upload your travel itinerary PDF to get organized reminders and easy access to attractions and restaurants.
        </p>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="w-5 h-5 mr-2" />
            Upload Travel Itinerary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Input
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                className="hidden"
                id="pdf-upload"
              />
              <label htmlFor="pdf-upload" className="cursor-pointer">
                <FileText className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">
                  Click to select your itinerary PDF file
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Maximum file size: 10MB
                </p>
              </label>
            </div>
            
            {uploadFile && (
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-blue-600" />
                  <span className="text-sm font-medium">{uploadFile.name}</span>
                </div>
                <Button
                  onClick={handleUpload}
                  disabled={uploadMutation.isPending}
                  size="sm"
                >
                  {uploadMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    'Upload & Process'
                  )}
                </Button>
              </div>
            )}

            {uploadMutation.isError && (
              <Alert>
                <XCircle className="w-4 h-4" />
                <AlertDescription>
                  Failed to upload PDF. Please try again.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Today's Reminders */}
      {todayReminders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayReminders.map((reminder: ItineraryReminder) => (
                <div
                  key={reminder.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    reminder.isCompleted 
                      ? 'bg-gray-50 border-gray-200 opacity-75' 
                      : 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                  }`}
                  onClick={() => handleReminderClick(reminder)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <span className="text-sm font-medium text-blue-600">
                          {formatTime(reminder.reminderTime)}
                        </span>
                        <span className="mx-2 text-gray-300">•</span>
                        <h3 className="font-medium">{reminder.title}</h3>
                      </div>
                      {reminder.description && (
                        <p className="text-sm text-gray-600 mb-1">{reminder.description}</p>
                      )}
                      {reminder.location && (
                        <p className="text-xs text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {reminder.location}
                        </p>
                      )}
                    </div>
                    {!reminder.isCompleted && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          completeReminderMutation.mutate(reminder.id);
                        }}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Itinerary List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Your Itineraries
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loadingItineraries ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin mr-2" />
              Loading itineraries...
            </div>
          ) : itineraries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No itineraries uploaded yet.</p>
              <p className="text-sm">Upload a PDF to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {itineraries.map((itinerary: PdfItinerary) => (
                <div key={itinerary.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-medium">
                        {itinerary.tripTitle || itinerary.originalName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Uploaded: {new Date(itinerary.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {getStatusBadge(itinerary.status)}
                  </div>
                  
                  {itinerary.destination && (
                    <div className="text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      {itinerary.destination}
                      {itinerary.startDate && itinerary.endDate && (
                        <span className="ml-2">
                          ({itinerary.startDate} to {itinerary.endDate})
                        </span>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {itinerary.status === 'completed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            // Set the date and scroll to schedule view
                            setSelectedDate(itinerary.startDate || new Date().toISOString().split('T')[0]);
                            // Scroll to schedule section
                            setTimeout(() => {
                              const scheduleElement = document.getElementById('schedule-view');
                              if (scheduleElement) {
                                scheduleElement.scrollIntoView({ behavior: 'smooth' });
                              }
                            }, 100);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Schedule
                        </Button>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteItineraryMutation.mutate(itinerary.id)}
                      disabled={deleteItineraryMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Date Selector and Reminders */}
      <Card id="schedule-view">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Schedule View
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label htmlFor="date-select" className="text-sm font-medium">
                Select Date:
              </label>
              <Input
                id="date-select"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>

            {loadingReminders ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Loading reminders...
              </div>
            ) : reminders.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Clock className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>No activities scheduled for this date.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {reminders.map((reminder: ItineraryReminder) => (
                  <div
                    key={reminder.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      reminder.isCompleted 
                        ? 'bg-gray-50 border-gray-200 opacity-75' 
                        : 'hover:bg-gray-50'
                    } ${reminder.isDailyReminder ? 'border-blue-200 bg-blue-50' : ''}`}
                    onClick={() => handleReminderClick(reminder)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          {reminder.reminderTime && (
                            <>
                              <span className="text-sm font-medium text-blue-600">
                                {formatTime(reminder.reminderTime)}
                              </span>
                              <span className="mx-2 text-gray-300">•</span>
                            </>
                          )}
                          <h3 className="font-medium">{reminder.title}</h3>
                          {reminder.relatedType && (
                            <Badge variant="outline" className="ml-2 text-xs">
                              {reminder.relatedType}
                            </Badge>
                          )}
                        </div>
                        {reminder.description && (
                          <p className="text-sm text-gray-600 mb-1">{reminder.description}</p>
                        )}
                        {reminder.location && (
                          <p className="text-xs text-gray-500 flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {reminder.location}
                          </p>
                        )}
                      </div>
                      {!reminder.isCompleted && !reminder.isDailyReminder && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            completeReminderMutation.mutate(reminder.id);
                          }}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}