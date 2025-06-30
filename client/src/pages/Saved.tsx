import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Heart, MapPin, Calendar, Utensils, Building2, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/hooks/useTranslation";

interface SavedItem {
  id: number;
  userId: string;
  itemType: 'destination' | 'attraction' | 'restaurant' | 'festival';
  itemId: number;
  itemName: string;
  itemImage?: string;
  createdAt: string;
}

export default function Saved() {
  const t = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: savedItems = [], isLoading } = useQuery({
    queryKey: ['/api/saved-items'],
    retry: false,
  });

  // Remove item mutation
  const removeMutation = useMutation({
    mutationFn: async (item: SavedItem) => {
      return await apiRequest(`/api/saved-items/${item.itemType}/${item.itemId}`, {
        method: 'DELETE',
      });
    },
    onSuccess: () => {
      toast({
        title: t('saved.removed'),
        description: t('saved.item_removed'),
      });
      queryClient.invalidateQueries({ queryKey: ['/api/saved-items'] });
    },
    onError: () => {
      toast({
        title: t('error'),
        description: t('saved.remove_error'),
        variant: "destructive",
      });
    },
  });

  const getItemIcon = (itemType: string) => {
    switch (itemType) {
      case 'destination':
        return <MapPin className="w-5 h-5 text-blue-500" />;
      case 'attraction':
        return <Building2 className="w-5 h-5 text-green-500" />;
      case 'restaurant':
        return <Utensils className="w-5 h-5 text-orange-500" />;
      case 'festival':
        return <Calendar className="w-5 h-5 text-purple-500" />;
      default:
        return <Heart className="w-5 h-5 text-gray-500" />;
    }
  };

  const getItemTypeLabel = (itemType: string) => {
    const labels = {
      destination: t('nav.destinations'),
      attraction: t('attraction'),
      restaurant: t('restaurant'),
      festival: t('festival')
    };
    return labels[itemType as keyof typeof labels] || itemType;
  };

  const getItemLink = (item: SavedItem) => {
    switch (item.itemType) {
      case 'destination':
        return `/destination/${item.itemId}`;
      case 'attraction':
        return `/attraction/${item.itemId}`;
      default:
        return '#';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-2 text-gray-600">{t('loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('saved.title')}</h1>
          <p className="text-gray-600">{t('saved.description')}</p>
        </div>

        {/* Saved Items */}
        {savedItems.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('saved.empty_title')}</h3>
            <p className="text-gray-600 mb-6">{t('saved.empty_description')}</p>
            <Link href="/" className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              {t('saved.explore_button')}
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {savedItems.map((item: SavedItem) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-start gap-4">
                  {/* Item Image */}
                  {item.itemImage && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.itemImage}
                        alt={item.itemName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getItemIcon(item.itemType)}
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                        {getItemTypeLabel(item.itemType)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.itemName}
                    </h3>
                    
                    <p className="text-sm text-gray-500">
                      {t('saved.saved_on')} {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {(item.itemType === 'destination' || item.itemType === 'attraction') && (
                      <Link
                        href={getItemLink(item)}
                        className="px-3 py-1.5 text-sm bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        {t('saved.view')}
                      </Link>
                    )}
                    
                    <button
                      onClick={() => removeMutation.mutate(item)}
                      disabled={removeMutation.isPending}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title={t('saved.remove')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}