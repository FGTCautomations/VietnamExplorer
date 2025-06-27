import React, { useState } from 'react';
import { MoreVertical, Link, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

interface ImageReplaceOverlayProps {
  imageId: number;
  currentImageUrl: string;
  imageCategory?: string;
  onImageReplaced?: (newUrl: string) => void;
  className?: string;
}

export default function ImageReplaceOverlay({ 
  imageId, 
  currentImageUrl, 
  imageCategory = 'general',
  onImageReplaced,
  className = ''
}: ImageReplaceOverlayProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch existing images for selection
  const { data: allImages } = useQuery({
    queryKey: ['/api/app-images'],
    enabled: isOpen
  });

  // Replace with URL mutation
  const urlReplaceMutation = useMutation({
    mutationFn: async (url: string) => {
      // Get Supabase session token
      const { data: { session } } = await (await import('@/lib/supabaseClient')).supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
      
      const response = await fetch(`/api/app-images/${imageId}/update-url`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ url, category: imageCategory }),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`URL update failed: ${errorText}`);
      }
      return response.json();
    },
    onSuccess: (data) => {
      toast({ title: "Image replaced successfully" });
      setIsOpen(false);
      setImageUrl('');
      
      // Clear all caches and invalidate all related queries
      queryClient.clear();
      queryClient.invalidateQueries({ queryKey: ['/api/app-images'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', imageCategory] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'destinations'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'restaurants'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'festivals'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'hero'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'food'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', 'photos'] });
      
      onImageReplaced?.(data.url);
      
      // Force immediate page reload to ensure all components refresh
      window.location.reload();
    },
    onError: (error: any) => {
      console.error('URL replace error:', error);
      toast({ title: "Replace failed", description: error.message, variant: "destructive" });
    },
  });

  // Replace with existing image
  const existingReplaceMutation = useMutation({
    mutationFn: async (existingImageId: number) => {
      // Get Supabase session token
      const { data: { session } } = await (await import('@/lib/supabaseClient')).supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
      
      const response = await fetch(`/api/app-images/${imageId}/replace-with/${existingImageId}`, {
        method: 'POST',
        headers,
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Replace failed: ${errorText}`);
      }
      return response.json();
    },
    onSuccess: (data) => {
      toast({ title: "Image replaced successfully" });
      setIsOpen(false);
      
      // Force complete cache invalidation
      queryClient.clear();
      queryClient.invalidateQueries({ queryKey: ['/api/app-images'] });
      queryClient.invalidateQueries({ queryKey: ['/api/app-images', imageCategory] });
      
      onImageReplaced?.(data.url);
      
      // Force page reload to ensure new image is visible
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    },
    onError: (error: any) => {
      console.error('Replace error:', error);
      toast({ title: "Replace failed", description: error.message, variant: "destructive" });
    },
  });

  const handleUrlUpdate = () => {
    if (!imageUrl.trim()) {
      toast({ title: "Please enter an image URL", variant: "destructive" });
      return;
    }
    urlReplaceMutation.mutate(imageUrl.trim());
  };

  const handleExistingImageSelect = (existingImageId: number) => {
    existingReplaceMutation.mutate(existingImageId);
  };

  // Filter images by category for better selection
  const filteredImages = (allImages as any[])?.filter(img => 
    img.id !== imageId && 
    (img.category === imageCategory || imageCategory === 'general')
  ) || [];

  return (
    <>
      <div 
        className={`absolute top-2 right-2 ${className}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <Button
          size="sm"
          variant="secondary"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsOpen(true);
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="h-8 w-8 p-0 bg-black/50 hover:bg-black/70 border-none text-white rounded-full"
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Replace Image</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Current image preview */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Current Image</p>
              <img 
                src={currentImageUrl} 
                alt="Current" 
                className="max-w-32 max-h-32 object-cover rounded border mx-auto"
              />
            </div>

            <Tabs defaultValue="url" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="url">
                  <Link className="w-4 h-4 mr-2" />
                  Enter URL
                </TabsTrigger>
                <TabsTrigger value="existing">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Use Existing
                </TabsTrigger>
              </TabsList>

              <TabsContent value="url" className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <div className="mb-4">
                    <Link className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <div className="space-y-4">
                      <p className="text-sm text-gray-500 mb-4">
                        Enter a Supabase image URL to replace this image
                      </p>
                      <div className="space-y-2">
                        <input
                          type="url"
                          placeholder="https://your-supabase-url.com/storage/v1/object/public/..."
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {imageUrl && (
                          <div className="mt-4 p-4 bg-gray-50 rounded border">
                            <p className="text-sm text-gray-600 mb-2">Preview:</p>
                            <img 
                              src={imageUrl} 
                              alt="Preview" 
                              className="max-w-32 max-h-32 object-cover rounded border mx-auto"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <Button 
                          onClick={handleUrlUpdate}
                          disabled={urlReplaceMutation.isPending || !imageUrl.trim()}
                          className="mt-4 w-full"
                        >
                          {urlReplaceMutation.isPending ? 'Updating...' : 'Replace Image'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="existing" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
                  {filteredImages.length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500">
                      No other images available in the {imageCategory} category
                    </div>
                  ) : (
                    filteredImages.map((img: any) => (
                      <Card 
                        key={img.id} 
                        className="cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={() => handleExistingImageSelect(img.id)}
                      >
                        <div className="p-2">
                          <img 
                            src={img.url} 
                            alt={img.filename} 
                            className="w-full h-24 object-cover rounded mb-2"
                          />
                          <div className="space-y-1">
                            <p className="text-xs text-gray-600 truncate" title={img.filename}>
                              {img.filename}
                            </p>
                            {img.category && (
                              <Badge variant="secondary" className="text-xs">
                                {img.category}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}