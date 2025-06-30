import React, { useState, useRef } from 'react';
import { Calendar, Plus, Upload, FileText, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from '@/lib/translationSystem';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';

interface ItineraryEntry {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location?: string;
  createdAt: string;
}

interface PdfFile {
  id: number;
  filename: string;
  uploadDate: string;
  size: number;
}

export default function CalendarTab() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: ''
  });

  // Fetch itinerary entries
  const { data: entries = [], isLoading: entriesLoading } = useQuery<ItineraryEntry[]>({
    queryKey: ['/api/itinerary'],
    enabled: true
  });

  // Fetch uploaded PDFs
  const { data: pdfs = [], isLoading: pdfsLoading } = useQuery<PdfFile[]>({
    queryKey: ['/api/itinerary/pdfs'],
    enabled: true
  });

  // Add new entry mutation
  const addEntryMutation = useMutation({
    mutationFn: (entry: Omit<ItineraryEntry, 'id' | 'createdAt'>) =>
      fetch('/api/itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(entry)
      }).then(res => {
        if (!res.ok) throw new Error('Failed to add entry');
        return res.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary'] });
      setShowAddForm(false);
      setNewEntry({ title: '', description: '', date: '', time: '', location: '' });
      toast({
        title: "Success",
        description: "Itinerary entry added successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add itinerary entry",
        variant: "destructive"
      });
    }
  });

  // Delete entry mutation
  const deleteEntryMutation = useMutation({
    mutationFn: (entryId: number) =>
      fetch(`/api/itinerary/${entryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      }).then(res => {
        if (!res.ok) throw new Error('Failed to delete entry');
        return res.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary'] });
      toast({
        title: "Success",
        description: "Itinerary entry deleted successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete itinerary entry",
        variant: "destructive"
      });
    }
  });

  // PDF upload mutation
  const uploadPdfMutation = useMutation({
    mutationFn: (formData: FormData) =>
      fetch('/api/itinerary/upload-pdf', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      }).then(res => {
        if (!res.ok) throw new Error('Upload failed');
        return res.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary/pdfs'] });
      toast({
        title: "Success",
        description: "PDF uploaded successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload PDF",
        variant: "destructive"
      });
    }
  });

  // Delete PDF mutation
  const deletePdfMutation = useMutation({
    mutationFn: (pdfId: number) =>
      fetch(`/api/itinerary/pdfs/${pdfId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      }).then(res => {
        if (!res.ok) throw new Error('Failed to delete PDF');
        return res.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/itinerary/pdfs'] });
      toast({
        title: "Success",
        description: "PDF deleted successfully"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete PDF",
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast({
        title: "Error",
        description: "Please select a PDF file",
        variant: "destructive"
      });
      return;
    }

    const formData = new FormData();
    formData.append('pdf', file);
    uploadPdfMutation.mutate(formData);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      const formData = new FormData();
      formData.append('pdf', file);
      uploadPdfMutation.mutate(formData);
    } else {
      toast({
        title: "Error",
        description: "Please drop a PDF file",
        variant: "destructive"
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (entriesLoading || pdfsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500">Loading itinerary...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">{t('itinerary.title')}</h1>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('itinerary.add_entry')}
        </Button>
      </div>

      {/* Add Entry Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{t('itinerary.add_entry')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Entry title"
              value={newEntry.title}
              onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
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
            <Textarea
              placeholder="Description"
              value={newEntry.description}
              onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
              rows={3}
            />
            <div className="flex gap-2">
              <Button 
                onClick={handleAddEntry}
                disabled={addEntryMutation.isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {addEntryMutation.isPending ? 'Adding...' : 'Add Entry'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* PDF Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            {t('itinerary.upload_pdf')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition-colors"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">{t('itinerary.drag_drop_pdf')}</p>
            <p className="text-sm text-gray-500">{t('itinerary.or_click_browse')}</p>
            <Button variant="outline" className="mt-4">
              {t('itinerary.browse_files')}
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileUpload}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* Uploaded PDFs */}
      {pdfs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded PDFs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pdfs.map((pdf: PdfFile) => (
                <div key={pdf.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-medium">{pdf.filename}</p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(pdf.size)} • {new Date(pdf.uploadDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deletePdfMutation.mutate(pdf.id)}
                    disabled={deletePdfMutation.isPending}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Itinerary Entries */}
      <Card>
        <CardHeader>
          <CardTitle>{t('itinerary.your_itinerary')}</CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">{t('itinerary.no_entries')}</p>
              <p className="text-sm text-gray-400">{t('itinerary.add_first_entry')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry: ItineraryEntry) => (
                <div key={entry.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{entry.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span>{new Date(entry.date).toLocaleDateString()}</span>
                        {entry.time && <span>{entry.time}</span>}
                        {entry.location && <span>📍 {entry.location}</span>}
                      </div>
                      {entry.description && (
                        <p className="text-gray-700">{entry.description}</p>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteEntryMutation.mutate(entry.id)}
                      disabled={deleteEntryMutation.isPending}
                      className="ml-4"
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
    </div>
  );
}