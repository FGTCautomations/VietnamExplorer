import React, { useState } from 'react';
import { MoreVertical, Upload, Image as ImageIcon, X } from 'lucide-react';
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch existing images for selection
  const { data: allImages } = useQuery({
    queryKey: ['/api/app-images'],
    enabled: isOpen
  });

  // Replace with upload mutation
  const uploadReplaceMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      // Get Supabase session token
      const { data: { session } } = await (await import('@/lib/supabaseClient')).supabase.auth.getSession();
      
      const headers: Record<string, string> = {};
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
      
      const response = await fetch(`/api/app-images/${imageId}/replace`, {
        method: 'POST',
        headers,
        body: formData,
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Upload failed: ${errorText}`);
      }
      return response.json();
    },
    onSuccess: (data) => {
      toast({ title: "Image replaced successfully" });
      setIsOpen(false);
      setSelectedFile(null);
      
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
      toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    },
  });

  // Replace with existing image mutation
  const existingReplaceMutation = useMutation({
    mutationFn: async (existingImageId: number) => {
      const existingImage = (allImages as any[])?.find(img => img.id === existingImageId);
      if (!existingImage) throw new Error('Image not found');
      
      // Get Supabase session token
      const { data: { session } } = await (await import('@/lib/supabaseClient')).supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
      
      const response = await fetch(`/api/app-images/${imageId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          filename: existingImage.filename,
          originalName: existingImage.originalName,
          url: existingImage.url
        }),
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
      
      // Clear all caches and force immediate refresh
      queryClient.clear();
      
      onImageReplaced?.(data.url);
      
      // Immediate page refresh to show new image
      window.location.reload();
    },
    onError: (error: any) => {
      toast({ title: "Replace failed", description: error.message, variant: "destructive" });
    },
  });

  const handleFileUpload = () => {
    if (!selectedFile) {
      toast({ title: "Please select a file", variant: "destructive" });
      return;
    }
    uploadReplaceMutation.mutate(selectedFile);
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

            <Tabs defaultValue="upload" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="upload">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New
                </TabsTrigger>
                <TabsTrigger value="existing">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Use Existing
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-4">
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const files = e.dataTransfer.files;
                    if (files && files[0] && files[0].type.startsWith('image/')) {
                      setSelectedFile(files[0]);
                    }
                  }}
                >
                  <div className="mb-4">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <div className="space-y-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => {
                            const target = e.target as HTMLInputElement;
                            const file = target.files?.[0];
                            if (file) {
                              setSelectedFile(file);
                            }
                          };
                          input.click();
                        }}
                        className="mb-2"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Image File
                      </Button>
                      <p className="text-sm text-gray-500">
                        Select JPG, PNG, or WebP files up to 10MB<br />
                        or drag and drop here
                      </p>
                    </div>
                  </div>
                  
                  {selectedFile && (
                    <div className="mt-4 p-4 bg-gray-50 rounded border">
                      <p className="text-sm text-gray-600 mb-2">Selected: {selectedFile.name}</p>
                      <img 
                        src={URL.createObjectURL(selectedFile)} 
                        alt="Preview" 
                        className="max-w-32 max-h-32 object-cover rounded border mx-auto"
                      />
                      <Button 
                        onClick={handleFileUpload}
                        disabled={uploadReplaceMutation.isPending}
                        className="mt-4 w-full"
                      >
                        {uploadReplaceMutation.isPending ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                            Uploading...
                          </>
                        ) : (
                          'Replace Image'
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="existing" className="space-y-4">
                <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
                  {filteredImages.map((image: any) => (
                    <Card 
                      key={image.id} 
                      className="cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
                      onClick={() => handleExistingImageSelect(image.id)}
                    >
                      <div className="relative">
                        <img
                          src={image.url || `/uploads/${image.filename}`}
                          alt={image.title}
                          className="w-full h-24 object-cover rounded-t"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = `<div class="h-24 bg-gray-100 flex items-center justify-center rounded-t">
                                <span class="text-xs text-gray-500">${image.title}</span>
                              </div>`;
                            }
                          }}
                        />
                        <div className="p-2">
                          <p className="text-xs font-medium truncate">{image.title}</p>
                          <Badge variant="outline" className="text-xs mt-1">
                            {image.category}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                {filteredImages.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No other images available in this category
                  </p>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}