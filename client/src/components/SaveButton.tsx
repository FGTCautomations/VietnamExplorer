import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface SaveButtonProps {
  itemType: 'destination' | 'attraction' | 'restaurant' | 'festival';
  itemId: number;
  itemName: string;
  itemImage?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function SaveButton({ 
  itemType, 
  itemId, 
  itemName, 
  itemImage, 
  className = "",
  size = 'md'
}: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  // Check if item is saved
  const { data: savedStatus } = useQuery({
    queryKey: [`/api/saved-items/check/${itemType}/${itemId}`],
    retry: false,
  });

  useEffect(() => {
    if (savedStatus && typeof savedStatus === 'object' && 'isSaved' in savedStatus) {
      setIsSaved((savedStatus as { isSaved: boolean }).isSaved);
    }
  }, [savedStatus]);

  // Save item mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/saved-items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          itemType,
          itemId,
          itemName,
          itemImage
        })
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      return response.json();
    },
    onSuccess: () => {
      setIsSaved(true);
      toast({
        title: "Saved!",
        description: `${itemName} has been added to your saved items.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/saved-items'] });
    },
    onError: (error: any) => {
      if (error.message.includes('409')) {
        setIsSaved(true);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Remove item mutation
  const removeMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/saved-items/${itemType}/${itemId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      return response.json();
    },
    onSuccess: () => {
      setIsSaved(false);
      toast({
        title: "Removed",
        description: `${itemName} has been removed from your saved items.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/saved-items'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isSaved) {
      removeMutation.mutate();
    } else {
      saveMutation.mutate();
    }
  };

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const isLoading = saveMutation.isPending || removeMutation.isPending;

  // Only show save button for non-admin accounts
  if (user?.isAdmin) {
    return null;
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`
        p-2 rounded-full transition-all duration-200 hover:scale-110
        ${isSaved 
          ? 'bg-red-100 text-red-500 hover:bg-red-200' 
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-red-400'
        }
        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      title={isSaved ? `Remove ${itemName} from saved` : `Save ${itemName}`}
    >
      <Heart 
        className={`${sizeClasses[size]} transition-all duration-200 ${
          isSaved ? 'fill-current' : ''
        }`}
      />
    </button>
  );
}