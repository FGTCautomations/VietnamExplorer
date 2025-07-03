import React, { useState, useRef } from 'react';
import { Calendar, Plus, Upload, FileText, Trash2, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from '@/lib/translationSystem';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';
import ItineraryManager from './ItineraryManager';

interface ItineraryEntry {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location?: string;
  createdAt: string;
}

export default function CalendarTab() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  
  const [activeTab, setActiveTab] = useState<'ai' | 'manual'>('ai');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: ''
  });

  // Fetch manual itinerary entries
  const { data: entries = [], isLoading: entriesLoading } = useQuery<ItineraryEntry[]>({
    queryKey: ['/api/itinerary'],
    enabled: true
  });

  // Add manual entry mutation
  const addEntryMutation = useMutation({
    mutationFn: (entry: typeof newEntry) => apiRequest('/api/itinerary', 'POST', entry),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary'] });
      setNewEntry({ title: '', description: '', date: '', time: '', location: '' });
      setShowAddForm(false);
      toast({
        title: "Success",
        description: "Entry added successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add entry",
        variant: "destructive"
      });
    }
  });

  // Delete manual entry mutation
  const deleteEntryMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/itinerary/${id}`, 'DELETE'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary'] });
      toast({
        title: "Success",
        description: "Entry deleted successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete entry",
        variant: "destructive"
      });
    }
  });

  const handleAddEntry = () => {
    if (!newEntry.title || !newEntry.date) {
      toast({
        title: "Error",
        description: "Title and date are required",
        variant: "destructive"
      });
      return;
    }
    addEntryMutation.mutate(newEntry);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t('calendar.title', 'Travel Calendar')}
        </h1>
        <p className="text-gray-600">
          Manage your travel schedule with AI-powered PDF processing or manual entry
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md transition-colors ${
            activeTab === 'ai'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Bot className="w-4 h-4 mr-2" />
          AI PDF Processing
        </button>
        <button
          onClick={() => setActiveTab('manual')}
          className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md transition-colors ${
            activeTab === 'manual'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <User className="w-4 h-4 mr-2" />
          Manual Entry
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'ai' ? (
        <ItineraryManager />
      ) : (
        <div className="space-y-6">
          {/* Add Entry Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Manual Entry
                </span>
                <Button
                  onClick={() => setShowAddForm(!showAddForm)}
                  variant={showAddForm ? "outline" : "default"}
                >
                  {showAddForm ? 'Cancel' : 'Add Entry'}
                </Button>
              </CardTitle>
            </CardHeader>
            {showAddForm && (
              <CardContent>
                <div className="space-y-4">
                  <Input
                    placeholder="Event title"
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  />
                  <Textarea
                    placeholder="Description"
                    value={newEntry.description}
                    onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="date"
                      value={newEntry.date}
                      onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                    />
                    <Input
                      type="time"
                      value={newEntry.time}
                      onChange={(e) => setNewEntry({ ...newEntry, time: e.target.value })}
                    />
                  </div>
                  <Input
                    placeholder="Location (optional)"
                    value={newEntry.location}
                    onChange={(e) => setNewEntry({ ...newEntry, location: e.target.value })}
                  />
                  <Button
                    onClick={handleAddEntry}
                    disabled={addEntryMutation.isPending}
                    className="w-full"
                  >
                    {addEntryMutation.isPending ? 'Adding...' : 'Add Entry'}
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Manual Entries List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Your Manual Entries
              </CardTitle>
            </CardHeader>
            <CardContent>
              {entriesLoading ? (
                <div className="text-center py-8 text-gray-500">
                  Loading entries...
                </div>
              ) : entries.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No manual entries yet.</p>
                  <p className="text-sm">Add your first entry above!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .map((entry) => (
                    <div key={entry.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">{entry.title}</h3>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteEntryMutation.mutate(entry.id)}
                          disabled={deleteEntryMutation.isPending}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="mr-4">{entry.date}</span>
                        {entry.time && (
                          <>
                            <span className="mr-4">{entry.time}</span>
                          </>
                        )}
                        {entry.location && (
                          <span>📍 {entry.location}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}