import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Plus, Trash2, Upload, X } from "lucide-react";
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
  const [uploadData, setUploadData] = useState({
    caption: "",
    destinationId: "",
  });

  // Fetch user photos
  const { data: photos = [], isLoading } = useQuery({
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
      setUploadData({ caption: "", destinationId: "" });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      toast({
        title: "Photo Uploaded",
        description: "Your photo has been added to your album.",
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
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please select a JPEG, PNG, or WebP image.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 10MB.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("photo", file);
    if (uploadData.caption) {
      formData.append("caption", uploadData.caption);
    }
    if (uploadData.destinationId) {
      formData.append("destinationId", uploadData.destinationId);
    }

    uploadPhotoMutation.mutate(formData);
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
                  <DialogTitle>Upload Photo</DialogTitle>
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
                      Select Photo
                    </Label>
                    <Input
                      id="photo-file"
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileSelect}
                      disabled={isUploading}
                      className="mt-1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      JPEG, PNG, or WebP up to 10MB
                    </p>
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

              <p className="text-xs text-gray-500 text-center">
                {photos.length} photos • Last updated {formatDate(photos[0]?.createdAt || new Date().toISOString())}
              </p>
            </div>
          )}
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
