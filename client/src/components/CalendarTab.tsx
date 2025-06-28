import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, Plus, Trash2, Calendar } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useTranslation } from "@/lib/translationSystem";

interface ItineraryEntry {
  id: number;
  date: string;
  title: string;
  description?: string;
  location?: string;
}

export default function CalendarTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    date: "",
    title: "",
    description: "",
    location: "",
  });

  // Fetch itinerary entries
  const { data: entries = [], isLoading } = useQuery({
    queryKey: ["/api/itinerary"],
    retry: false,
  });

  // Add entry mutation
  const addEntryMutation = useMutation({
    mutationFn: async (entry: typeof newEntry) => {
      await apiRequest("POST", "/api/itinerary", entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/itinerary"] });
      setNewEntry({ date: "", title: "", description: "", location: "" });
      setShowAddForm(false);
      toast({
        title: "Entry Added",
        description: "Your itinerary entry has been added successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      if (error.message.includes("403")) {
        toast({
          title: "Premium Feature",
          description: "Itinerary planning requires premium access.",
          variant: "destructive",
        });
        return;
      }
      
      toast({
        title: t('common.error'),
        description: "Failed to add itinerary entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete entry mutation
  const deleteEntryMutation = useMutation({
    mutationFn: async (entryId: number) => {
      await apiRequest("DELETE", `/api/itinerary/${entryId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/itinerary"] });
      toast({
        title: "Entry Deleted",
        description: "Your itinerary entry has been removed.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      toast({
        title: t('common.error'),
        description: "Failed to delete entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddEntry = () => {
    if (!newEntry.date || !newEntry.title) {
      toast({
        title: "Missing Information",
        description: "Please provide a date and title for your entry.",
        variant: "destructive",
      });
      return;
    }

    addEntryMutation.mutate(newEntry);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast({
        title: "Invalid File",
        description: "Please upload a PDF file.",
        variant: "destructive",
      });
      return;
    }

    // TODO: Implement PDF parsing functionality
    toast({
      title: "PDF Upload",
      description: "PDF parsing functionality will be implemented soon.",
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDayNumber = (dateString: string, entries: ItineraryEntry[]) => {
    const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sortedEntries.findIndex(entry => entry.date === dateString) + 1;
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
          <div className="h-24 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3 flex items-center">
            <Calendar className="text-primary w-5 h-5 mr-2" />
            Travel Itinerary
          </h3>
          
          {/* PDF Upload */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 mb-4 text-center">
            <Upload className="text-gray-400 w-8 h-8 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Upload your travel PDF</p>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              className="hidden"
              id="pdf-upload"
            />
            <Button asChild className="bg-primary hover:bg-blue-600 text-white text-sm">
              <label htmlFor="pdf-upload" className="cursor-pointer">
                Choose File
              </label>
            </Button>
          </div>

          {/* Itinerary Entries */}
          <div className="space-y-3 mb-4">
            {entries.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No itinerary entries yet</p>
                <p className="text-xs text-gray-400">Add your first entry or upload a PDF</p>
              </div>
            ) : (
              entries
                .sort((a: ItineraryEntry, b: ItineraryEntry) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((entry: ItineraryEntry) => (
                <div key={entry.id} className="border-l-4 border-primary pl-4 py-2 relative group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-darkText">{formatDate(entry.date)}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">Day {getDayNumber(entry.date, entries)}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteEntryMutation.mutate(entry.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto"
                      >
                        <Trash2 className="w-3 h-3 text-red-500" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">{entry.title}</p>
                  {entry.description && (
                    <p className="text-xs text-gray-500">{entry.description}</p>
                  )}
                  {entry.location && (
                    <p className="text-xs text-blue-600">📍 {entry.location}</p>
                  )}
                </div>
              ))
            )}
          </div>
          
          {/* Add Entry Form */}
          {showAddForm ? (
            <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
              <div>
                <Label htmlFor="entry-date" className="text-xs text-gray-600">Date</Label>
                <Input
                  id="entry-date"
                  type="date"
                  value={newEntry.date}
                  onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                  className="text-sm"
                />
              </div>
              <div>
                <Label htmlFor="entry-title" className="text-xs text-gray-600">Title</Label>
                <Input
                  id="entry-title"
                  type="text"
                  placeholder="e.g., Visit Ben Thanh Market"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  className="text-sm"
                />
              </div>
              <div>
                <Label htmlFor="entry-location" className="text-xs text-gray-600">Location (optional)</Label>
                <Input
                  id="entry-location"
                  type="text"
                  placeholder="e.g., District 1, Ho Chi Minh City"
                  value={newEntry.location}
                  onChange={(e) => setNewEntry({ ...newEntry, location: e.target.value })}
                  className="text-sm"
                />
              </div>
              <div>
                <Label htmlFor="entry-description" className="text-xs text-gray-600">Description (optional)</Label>
                <Textarea
                  id="entry-description"
                  placeholder="Additional details about this activity..."
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  className="text-sm h-20"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  onClick={handleAddEntry}
                  disabled={addEntryMutation.isPending}
                  className="flex-1 bg-primary hover:bg-blue-600 text-white text-sm"
                >
                  {addEntryMutation.isPending ? "Adding..." : "Add Entry"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 text-sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setShowAddForm(true)}
              className="w-full border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Day
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
