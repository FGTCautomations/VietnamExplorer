import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Upload, 
  FileText, 
  Trash2, 
  Users, 
  Search,
  Download,
  Edit3,
  X,
  Save,
  Clock,
  Calendar,
  MapPin,
  Eye,
  Plus,
  Filter,
  UserCheck,
  Edit2,
  Check
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

interface PdfItinerary {
  id: number;
  userId: string;
  userEmail?: string;
  filename: string;
  originalName: string;
  extractedText?: string;
  status: 'processing' | 'completed' | 'error';
  tripTitle?: string;
  destination?: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

interface User {
  id: string;
  email: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  createdAt: string;
}

interface ItineraryReminder {
  id: number;
  itineraryId: number;
  userId: string;
  title: string;
  description: string;
  scheduledDate: string;
  scheduledTime: string;
  location: string;
  isDailyReminder: boolean;
  isCompleted: boolean;
  attractionId?: number;
  restaurantId?: number;
  createdAt: string;
}

export default function AdminItineraryManager() {
  const [selectedUserId, setSelectedUserId] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [uploadUserId, setUploadUserId] = useState<string>('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [selectedItineraryId, setSelectedItineraryId] = useState<number | null>(null);
  const [editingReminder, setEditingReminder] = useState<number | null>(null);
  const [editingItineraryName, setEditingItineraryName] = useState<number | null>(null);
  const [editingNameValue, setEditingNameValue] = useState('');
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    scheduledDate: '',
    scheduledTime: '',
    location: ''
  });
  const queryClient = useQueryClient();

  // Fetch all users for selection
  const { data: users = [] } = useQuery<User[]>({
    queryKey: ['/api/admin/users'],
    staleTime: 5 * 60 * 1000
  });

  // Fetch all itineraries for all users
  const { data: allItineraries = [], isLoading: loadingItineraries } = useQuery<PdfItinerary[]>({
    queryKey: ['/api/admin/itineraries'],
    staleTime: 2 * 60 * 1000
  });

  // Fetch reminders for selected itinerary
  const { data: reminders = [] } = useQuery<ItineraryReminder[]>({
    queryKey: ['/api/reminders', selectedItineraryId],
    enabled: !!selectedItineraryId,
    staleTime: 1 * 60 * 1000
  });

  // Filter itineraries based on selection
  const filteredItineraries = useMemo(() => {
    let filtered = allItineraries;

    // Filter by user
    if (selectedUserId !== 'all') {
      filtered = filtered.filter(itinerary => itinerary.userId === selectedUserId);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(itinerary => 
        itinerary.originalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        itinerary.tripTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        itinerary.destination?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        itinerary.userEmail?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(itinerary => itinerary.status === statusFilter);
    }

    return filtered;
  }, [allItineraries, selectedUserId, searchTerm, statusFilter]);

  // Delete itinerary mutation (admin can delete any user's itinerary)
  const deleteItineraryMutation = useMutation({
    mutationFn: async ({ itineraryId, userId }: { itineraryId: number; userId: string }) => {
      const response = await fetch(`/api/admin/itineraries/${itineraryId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase?.auth.getSession())?.data.session?.access_token}`
        },
        body: JSON.stringify({ userId })
      });
      if (!response.ok) throw new Error('Failed to delete itinerary');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/itineraries'] });
    }
  });

  // Update reminder mutation
  const updateReminderMutation = useMutation({
    mutationFn: async ({ reminderId, updateData }: { reminderId: number; updateData: Partial<ItineraryReminder> }) => {
      const authHeaders: Record<string, string> = {};
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          authHeaders['Authorization'] = `Bearer ${session.access_token}`;
        }
      }
      
      const response = await fetch(`/api/reminders/${reminderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders
        },
        body: JSON.stringify(updateData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to update reminder');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reminders', selectedItineraryId] });
      setEditingReminder(null);
      setEditForm({ title: '', description: '', scheduledDate: '', scheduledTime: '', location: '' });
    }
  });

  // Update itinerary name mutation
  const updateItineraryNameMutation = useMutation({
    mutationFn: async ({ itineraryId, filename }: { itineraryId: number; filename: string }) => {
      const authHeaders: Record<string, string> = {};
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          authHeaders['Authorization'] = `Bearer ${session.access_token}`;
        }
      }
      
      const response = await fetch(`/api/admin/itineraries/${itineraryId}/name`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders
        },
        body: JSON.stringify({ filename })
      });
      
      if (!response.ok) {
        throw new Error('Failed to update itinerary name');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/itineraries'] });
    }
  });

  // Delete reminder mutation
  const deleteReminderMutation = useMutation({
    mutationFn: async (reminderId: number) => {
      const authHeaders: Record<string, string> = {};
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          authHeaders['Authorization'] = `Bearer ${session.access_token}`;
        }
      }
      
      const response = await fetch(`/api/admin/reminders/${reminderId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete reminder');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reminders', selectedItineraryId] });
    }
  });

  // Upload itinerary for specific user
  const uploadMutation = useMutation({
    mutationFn: async ({ file, userId }: { file: File; userId: string }) => {
      const formData = new FormData();
      formData.append('pdf', file);
      formData.append('userId', userId);
      
      const authHeaders: Record<string, string> = {};
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          authHeaders['Authorization'] = `Bearer ${session.access_token}`;
        }
      }

      const response = await fetch('/api/admin/itinerary/upload', {
        method: 'POST',
        headers: authHeaders,
        body: formData
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Upload failed');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/itineraries'] });
      setUploadFile(null);
      setUploadUserId('');
    }
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setUploadFile(file);
    }
  };

  const handleUpload = () => {
    if (uploadFile && uploadUserId) {
      uploadMutation.mutate({ file: uploadFile, userId: uploadUserId });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'processing':
        return <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>;
      case 'error':
        return <Badge className="bg-red-100 text-red-800">Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getUserEmail = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.email || 'Unknown User';
  };

  const selectedUserEmail = selectedUserId !== 'all' 
    ? getUserEmail(selectedUserId) 
    : 'All Users';

  // Helper functions for editing reminders
  const startEditingReminder = (reminder: ItineraryReminder) => {
    setEditingReminder(reminder.id);
    setEditForm({
      title: reminder.title,
      description: reminder.description,
      scheduledDate: reminder.scheduledDate,
      scheduledTime: reminder.scheduledTime,
      location: reminder.location
    });
  };

  const cancelEditing = () => {
    setEditingReminder(null);
    setEditForm({ title: '', description: '', scheduledDate: '', scheduledTime: '', location: '' });
  };

  const saveReminderChanges = () => {
    if (editingReminder) {
      updateReminderMutation.mutate({
        reminderId: editingReminder,
        updateData: editForm
      });
    }
  };

  const handleViewItineraryDetails = (itinerary: PdfItinerary) => {
    setSelectedItineraryId(itinerary.id);
  };

  const startEditingItineraryName = (itinerary: PdfItinerary) => {
    setEditingItineraryName(itinerary.id);
    setEditingNameValue(itinerary.filename);
  };

  const cancelNameEditing = () => {
    setEditingItineraryName(null);
    setEditingNameValue('');
  };

  const saveNameChanges = () => {
    if (editingItineraryName) {
      updateItineraryNameMutation.mutate({
        itineraryId: editingItineraryName,
        filename: editingNameValue
      });
      setEditingItineraryName(null);
      setEditingNameValue('');
    }
  };

  const handleDeleteReminder = (reminderId: number) => {
    if (confirm('Are you sure you want to delete this section? This action cannot be undone.')) {
      deleteReminderMutation.mutate(reminderId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Admin Itinerary Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* User Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Filter by User</label>
              <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select user" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users ({allItineraries.length})</SelectItem>
                  {users.map(user => {
                    const userItineraries = allItineraries.filter(i => i.userId === user.id);
                    return (
                      <SelectItem key={user.id} value={user.id}>
                        {user.email} ({userItineraries.length})
                        {user.isAdmin && <UserCheck className="w-3 h-3 inline ml-1" />}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Filter by Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search */}
            <div>
              <label className="text-sm font-medium mb-2 block">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <Input
                  placeholder="Search itineraries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                <strong>{filteredItineraries.length}</strong> of <strong>{allItineraries.length}</strong> itineraries
                <br />
                <span className="text-xs">for {selectedUserEmail}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload New Itinerary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Upload Itinerary for User
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-sm font-medium mb-2 block">Select User</label>
              <Select value={uploadUserId} onValueChange={setUploadUserId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose user" />
                </SelectTrigger>
                <SelectContent>
                  {users.map(user => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.email}
                      {user.isAdmin && <UserCheck className="w-3 h-3 inline ml-1" />}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Upload PDF</label>
              <Input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                disabled={uploadMutation.isPending}
              />
            </div>

            <Button
              onClick={handleUpload}
              disabled={!uploadFile || !uploadUserId || uploadMutation.isPending}
              className="w-full"
            >
              {uploadMutation.isPending ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Itinerary
                </>
              )}
            </Button>
          </div>

          {uploadMutation.isError && (
            <Alert className="mt-4">
              <AlertDescription>
                {uploadMutation.error?.message || 'Upload failed'}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Itineraries List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            All User Itineraries
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loadingItineraries ? (
            <div className="flex items-center justify-center py-8">
              <Clock className="w-6 h-6 animate-spin mr-2" />
              Loading itineraries...
            </div>
          ) : filteredItineraries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No itineraries found.</p>
              {searchTerm && <p className="text-sm">Try adjusting your search or filters.</p>}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItineraries.map((itinerary: PdfItinerary) => (
                <div key={itinerary.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium">
                          {itinerary.tripTitle || itinerary.originalName}
                        </h3>
                        {getStatusBadge(itinerary.status)}
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {getUserEmail(itinerary.userId)}
                        </div>
                        <div className="flex items-center">
                          <FileText className="w-3 h-3 mr-1" />
                          {editingItineraryName === itinerary.id ? (
                            <div className="flex items-center space-x-2">
                              <Input
                                value={editingNameValue}
                                onChange={(e) => setEditingNameValue(e.target.value)}
                                className="text-sm h-6 px-2"
                                placeholder="Enter filename"
                              />
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={saveNameChanges}
                                className="h-6 px-1"
                              >
                                <Check className="w-3 h-3" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={cancelNameEditing}
                                className="h-6 px-1"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <span>File: {itinerary.filename}</span>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={() => startEditingItineraryName(itinerary)}
                                className="h-5 px-1"
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          Uploaded: {new Date(itinerary.createdAt).toLocaleDateString()}
                        </div>
                        {itinerary.destination && (
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {itinerary.destination}
                            {itinerary.startDate && itinerary.endDate && (
                              <span className="ml-2">
                                ({itinerary.startDate} to {itinerary.endDate})
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {itinerary.status === 'completed' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleViewItineraryDetails(itinerary)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View & Edit Entries
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteItineraryMutation.mutate({ 
                        itineraryId: itinerary.id, 
                        userId: itinerary.userId 
                      })}
                      disabled={deleteItineraryMutation.isPending}
                      className="text-red-600 hover:text-red-800"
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

      {/* Itinerary Entries Edit Section */}
      {selectedItineraryId && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Edit3 className="w-5 h-5 mr-2" />
                Edit Itinerary Entries
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => setSelectedItineraryId(null)}
              >
                <X className="w-4 h-4" />
                Close
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {reminders.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No itinerary entries found for this trip.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reminders.map((reminder: ItineraryReminder) => (
                  <div key={reminder.id} className="border rounded-lg p-4">
                    {editingReminder === reminder.id ? (
                      // Edit form
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium mb-1 block">Title</label>
                            <Input
                              value={editForm.title}
                              onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                              placeholder="Activity title"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">Location</label>
                            <Input
                              value={editForm.location}
                              onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                              placeholder="Location"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">Date</label>
                            <Input
                              type="date"
                              value={editForm.scheduledDate}
                              onChange={(e) => setEditForm(prev => ({ ...prev, scheduledDate: e.target.value }))}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">Time</label>
                            <Input
                              type="time"
                              value={editForm.scheduledTime}
                              onChange={(e) => setEditForm(prev => ({ ...prev, scheduledTime: e.target.value }))}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1 block">Description</label>
                          <Input
                            value={editForm.description}
                            onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Activity description"
                          />
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            onClick={saveReminderChanges}
                            disabled={updateReminderMutation.isPending}
                          >
                            {updateReminderMutation.isPending ? (
                              <Clock className="w-4 h-4 mr-1 animate-spin" />
                            ) : (
                              <Save className="w-4 h-4 mr-1" />
                            )}
                            Save Changes
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEditing}>
                            <X className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      // Display view
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{reminder.title}</h4>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => startEditingReminder(reminder)}
                            >
                              <Edit3 className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDeleteReminder(reminder.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {reminder.scheduledDate} at {reminder.scheduledTime}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {reminder.location}
                          </div>
                          {reminder.description && (
                            <p className="mt-2">{reminder.description}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            {updateReminderMutation.isError && (
              <Alert className="mt-4">
                <AlertDescription>
                  {updateReminderMutation.error?.message || 'Failed to update entry'}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}