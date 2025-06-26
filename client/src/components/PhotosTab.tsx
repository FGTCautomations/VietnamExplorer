import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Plus, Trash2, Upload, X, ExternalLink, Smartphone } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface UserPhoto {
  id: number;
  filename: string;
  originalName: string;
  caption?: string;
  destinationId?: number;
  createdAt: string;
}

export default function PhotosTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<UserPhoto | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadData, setUploadData] = useState({
    caption: "",
    destinationId: "",
  });

  // Fetch user photos
  const { data: photos = [], isLoading } = useQuery<UserPhoto[]>({
    queryKey: ["/api/photos"],
    retry: false,
  });

  // Upload photo mutation
  const uploadPhotoMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/photos", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`${response.status}: ${text}`);
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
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
          description: "Photo album requires premium access.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Upload Failed",
        description: "Failed to upload photo. Please try again.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsUploading(false);
    },
  });

  // Delete photo mutation
  const deletePhotoMutation = useMutation({
    mutationFn: async (photoId: number) => {
      await apiRequest("DELETE", `/api/photos/${photoId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
      toast({
        title: "Photo Deleted",
        description: "Your photo has been removed from your album.",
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
        title: "Delete Failed",
        description: "Failed to delete photo. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const validFiles = files.filter(file => allowedTypes.includes(file.type));
    
    if (validFiles.length !== files.length) {
      toast({
        title: "Invalid File Type",
        description: "Some files were skipped. Only JPEG, PNG, or WebP images are allowed.",
        variant: "destructive",
      });
    }

    // Check file sizes
    const maxSize = 5 * 1024 * 1024; // 5MB
    const oversizedFiles = validFiles.filter(file => file.size > maxSize);
    
    if (oversizedFiles.length > 0) {
      toast({
        title: "Files Too Large",
        description: `${oversizedFiles.length} file(s) are larger than 5MB and will be skipped.`,
        variant: "destructive",
      });
    }

    const validSizedFiles = validFiles.filter(file => file.size <= maxSize);
    if (validSizedFiles.length === 0) return;

    setSelectedFiles(prev => [...prev, ...validSizedFiles]);
  };

  const handleUploadSelected = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    
    try {
      for (const file of selectedFiles) {
        const formData = new FormData();
        formData.append("photo", file);
        formData.append("caption", uploadData.caption);
        formData.append("destinationId", uploadData.destinationId);

        await uploadPhotoMutation.mutateAsync(formData);
      }
      
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      toast({
        title: "Upload Complete",
        description: `Successfully uploaded ${selectedFiles.length} photo(s).`,
      });
    } catch (error) {
      // Error handling is already in the mutation
    } finally {
      setIsUploading(false);
    }
  };

  const getPhotoUrl = (filename: string) => {
    return `/uploads/${filename}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-gray-200 rounded-2xl"></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 bg-gray-200 rounded-lg"></div>
            <div className="h-24 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-darkText flex items-center">
              <Camera className="text-primary w-5 h-5 mr-2" />
              My Vietnam Photos
            </h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-blue-600 text-white px-3 py-1 text-sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm">
                <DialogHeader>
                  <DialogTitle>Upload Photos</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="photo-caption" className="text-sm font-medium">
                      Caption (optional)
                    </Label>
                    <Input
                      id="photo-caption"
                      placeholder="Describe your photo..."
                      value={uploadData.caption}
                      onChange={(e) =>
                        setUploadData({ ...uploadData, caption: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="photo-file" className="text-sm font-medium">
                      Select Photos
                    </Label>
                    <Input
                      id="photo-file"
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileSelect}
                      disabled={isUploading}
                      className="mt-1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Select multiple JPEG, PNG, or WebP files up to 5MB each
                    </p>
                    
                    {/* Selected Files Preview */}
                    {selectedFiles.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <Label className="text-xs font-medium text-gray-600">
                          Selected files ({selectedFiles.length}):
                        </Label>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {selectedFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between text-xs bg-gray-50 p-2 rounded">
                              <span className="truncate">{file.name}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedFiles(files => files.filter((_, i) => i !== index))}
                                className="h-6 w-6 p-0"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                        <Button
                          type="button"
                          onClick={handleUploadSelected}
                          disabled={isUploading}
                          className="w-full bg-primary hover:bg-blue-600 text-white"
                        >
                          {isUploading ? (
                            <div className="flex items-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                              Uploading...
                            </div>
                          ) : (
                            <>
                              <Upload className="w-4 h-4 mr-2" />
                              Upload {selectedFiles.length} Photo{selectedFiles.length > 1 ? 's' : ''}
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Photo Upload Area */}
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center mb-4">
            <Camera className="text-gray-400 w-8 h-8 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Upload your travel memories</p>
            <p className="text-xs text-gray-500">Support JPG, PNG, WebP up to 10MB</p>
          </div>

          {/* Photos Grid */}
          {photos.length === 0 ? (
            <div className="text-center py-8">
              <Camera className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No photos yet</p>
              <p className="text-xs text-gray-400">Upload your first travel photo</p>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {photos.map((photo: UserPhoto) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={getPhotoUrl(photo.filename)}
                      alt={photo.caption || photo.originalName}
                      className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                      onClick={() => setSelectedPhoto(photo)}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200";
                      }}
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deletePhotoMutation.mutate(photo.id)}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto w-auto"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center mb-4">
                {photos.length} photos • Last updated {formatDate(photos[0]?.createdAt || new Date().toISOString())}
              </p>

              {/* Photo Album Creation */}
              {photos.length >= 3 && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-darkText mb-2 flex items-center">
                    📖 Create Photo Album
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Transform your Vietnam memories into a professional photo book
                  </p>
                  <div className="space-y-2">
                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                      onClick={() => {
                        const photoUrls = photos.slice(0, 20).map((photo: UserPhoto) => 
                          window.location.origin + getPhotoUrl(photo.filename)
                        ).join(',');
                        window.open(`https://www.shutterfly.com/photo-books?photos=${encodeURIComponent(photoUrls)}`, '_blank');
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Create with Shutterfly
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-purple-200 hover:bg-purple-50"
                      onClick={() => {
                        const photoUrls = photos.slice(0, 15).map((photo: UserPhoto) => 
                          window.location.origin + getPhotoUrl(photo.filename)
                        ).join(',');
                        window.open(`https://www.mixbook.com/photo-books?source=vietnam-travel&photos=${encodeURIComponent(photoUrls)}`, '_blank');
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Create with Mixbook
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Professional photo books starting from $15
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Grab Transportation Links */}
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-darkText flex items-center">
              <Smartphone className="text-green-600 w-5 h-5 mr-2" />
              Transportation in Vietnam
            </h3>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h4 className="font-semibold text-darkText">Grab - Southeast Asia's Super App</h4>
                <p className="text-sm text-gray-600">Safe, reliable transportation & food delivery</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                className="bg-gray-900 hover:bg-gray-800 text-white"
                onClick={() => window.open('https://apps.apple.com/app/grab-app/id647268330', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                App Store
              </Button>
              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => window.open('https://play.google.com/store/apps/details?id=com.grabtaxi.passenger', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Google Play
              </Button>
            </div>
            
            <div className="mt-3 text-xs text-gray-600 space-y-1">
              <p>• Available in Ho Chi Minh City, Hanoi, Da Nang & more</p>
              <p>• Book rides, order food, and make payments</p>
              <p>• Supports English language for tourists</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photo Detail Modal */}
      {selectedPhoto && (
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle className="truncate">{selectedPhoto.originalName}</DialogTitle>
            </DialogHeader>
            <div>
              <img
                src={getPhotoUrl(selectedPhoto.filename)}
                alt={selectedPhoto.caption || selectedPhoto.originalName}
                className="w-full rounded-lg mb-3"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400";
                }}
              />
              {selectedPhoto.caption && (
                <p className="text-sm text-gray-700 mb-2">{selectedPhoto.caption}</p>
              )}
              <p className="text-xs text-gray-500">
                Uploaded {formatDate(selectedPhoto.createdAt)}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
