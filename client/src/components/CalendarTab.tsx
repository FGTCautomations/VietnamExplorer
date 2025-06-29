import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, Plus, Trash2, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/lib/translationSystem";
import { useItineraryEntries, useCreateItineraryEntry, useDeleteItineraryEntry } from "@/hooks/api/useItinerary";
import type { ItineraryEntry, CreateItineraryEntryForm } from "@/types";

export default function CalendarTab() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState<CreateItineraryEntryForm>({
    date: "",
    title: "",
    description: "",
    location: "",
    time: "",
  });

  // Fetch itinerary entries
  const { data: entries = [], isLoading } = useItineraryEntries();

  // Add entry mutation
  const addEntryMutation = useCreateItineraryEntry();
  
  // Delete entry mutation
  const deleteEntryMutation = useDeleteItineraryEntry();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDayNumber = (dateString: string, allEntries: ItineraryEntry[]) => {
    const sortedDates = allEntries
      .map(entry => entry.date)
      .sort()
      .filter((date, index, arr) => arr.indexOf(date) === index);
    return sortedDates.indexOf(dateString) + 1;
  };

  const handleAddEntry = () => {
    if (!newEntry.title || !newEntry.date) {
      toast({
        title: t('common.error'),
        description: "Please fill in required fields",
        variant: "destructive",
      });
      return;
    }

    addEntryMutation.mutate(newEntry, {
      onSuccess: () => {
        toast({
          title: "Entry Added",
          description: "Your itinerary entry has been created.",
        });
        setNewEntry({
          date: "",
          title: "",
          description: "",
          location: "",
          time: "",
        });
        setShowAddForm(false);
      },
      onError: () => {
        toast({
          title: t('common.error'),
          description: "Failed to add entry. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const handleDeleteEntry = (entryId: number) => {
    deleteEntryMutation.mutate(entryId, {
      onSuccess: () => {
        toast({
          title: "Entry Deleted",
          description: "Your itinerary entry has been removed.",
        });
      },
      onError: () => {
        toast({
          title: t('common.error'),
          description: "Failed to delete entry. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse bg-gray-200 h-32 rounded-lg"></div>
        <div className="animate-pulse bg-gray-200 h-24 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-darkText">{t('itinerary.title')}</h2>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary text-white hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('itinerary.add_entry')}
        </Button>
      </div>

      {/* Add Entry Form */}
      {showAddForm && (
        <Card className="bg-white shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <h3 className="font-bold text-darkText mb-3">{t('itinerary.new_entry')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">{t('itinerary.date')} *</Label>
                <Input
                  id="date"
                  type="date"
                  value={newEntry.date}
                  onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="time">{t('itinerary.time')}</Label>
                <Input
                  id="time"
                  type="time"
                  value={newEntry.time}
                  onChange={(e) => setNewEntry({ ...newEntry, time: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="title">{t('itinerary.title')} *</Label>
                <Input
                  id="title"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  placeholder={t('itinerary.title_placeholder')}
                  className="mt-1"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="location">{t('itinerary.location')}</Label>
                <Input
                  id="location"
                  value={newEntry.location}
                  onChange={(e) => setNewEntry({ ...newEntry, location: e.target.value })}
                  placeholder={t('itinerary.location_placeholder')}
                  className="mt-1"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="description">{t('itinerary.description')}</Label>
                <Textarea
                  id="description"
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  placeholder={t('itinerary.description_placeholder')}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                onClick={handleAddEntry}
                disabled={addEntryMutation.isPending}
                className="bg-primary text-white hover:bg-primary/90"
              >
                {addEntryMutation.isPending ? t('common.saving') : t('common.save')}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowAddForm(false)}
              >
                {t('common.cancel')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Itinerary Entries */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-4">{t('itinerary.your_itinerary')}</h3>
          
          <div className="space-y-3 mb-4">
            {entries.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">{t('itinerary.no_entries')}</p>
                <p className="text-xs text-gray-400">{t('itinerary.add_first_entry')}</p>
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
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto text-red-600 hover:text-red-700"
                        disabled={deleteEntryMutation.isPending}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  {entry.time && (
                    <p className="text-xs text-gray-500 mb-1">{entry.time}</p>
                  )}
                  <h4 className="font-medium text-sm text-darkText mb-1">{entry.title}</h4>
                  {entry.location && (
                    <p className="text-xs text-gray-600 mb-1">📍 {entry.location}</p>
                  )}
                  {entry.description && (
                    <p className="text-xs text-gray-600">{entry.description}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* PDF Upload Section */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardContent className="p-4">
          <h3 className="font-bold text-darkText mb-3">{t('itinerary.upload_pdf')}</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">{t('itinerary.drag_drop_pdf')}</p>
            <p className="text-xs text-gray-500">{t('itinerary.or_click_browse')}</p>
            <Button variant="outline" className="mt-2">
              {t('itinerary.browse_files')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}