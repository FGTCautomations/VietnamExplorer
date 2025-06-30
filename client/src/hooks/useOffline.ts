import { useState, useEffect, useCallback } from 'react';
import { offlineService, OfflineGuide } from '../services/offlineService';
import { useToast } from './use-toast';

export interface OfflineStatus {
  isOnline: boolean;
  isDownloading: boolean;
  downloadProgress: number;
  guides: OfflineGuide[];
  storageUsage: { used: number; available: number };
}

export function useOffline() {
  const { toast } = useToast();
  const [status, setStatus] = useState<OfflineStatus>({
    isOnline: navigator.onLine,
    isDownloading: false,
    downloadProgress: 0,
    guides: [],
    storageUsage: { used: 0, available: 0 }
  });

  const updateOnlineStatus = useCallback(async () => {
    const isOnline = await offlineService.isOnline();
    setStatus(prev => ({ ...prev, isOnline }));
  }, []);

  const loadOfflineGuides = useCallback(async () => {
    try {
      const guides = await offlineService.getOfflineGuides();
      const storageUsage = await offlineService.getStorageUsage();
      setStatus(prev => ({ ...prev, guides, storageUsage }));
    } catch (error) {
      console.error('Failed to load offline guides:', error);
    }
  }, []);

  const downloadGuide = useCallback(async (destinationId: number, destinationName: string) => {
    setStatus(prev => ({ ...prev, isDownloading: true, downloadProgress: 0 }));

    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setStatus(prev => ({
          ...prev,
          downloadProgress: Math.min(prev.downloadProgress + 10, 90)
        }));
      }, 500);

      const guide = await offlineService.downloadGuide(destinationId);
      
      clearInterval(progressInterval);
      setStatus(prev => ({ 
        ...prev, 
        isDownloading: false, 
        downloadProgress: 100,
        guides: [...prev.guides.filter(g => g.destinationId !== destinationId), guide]
      }));

      toast({
        title: "Download Complete",
        description: `${destinationName} guide is now available offline`,
      });

      // Reset progress after success
      setTimeout(() => {
        setStatus(prev => ({ ...prev, downloadProgress: 0 }));
      }, 2000);

      await loadOfflineGuides(); // Refresh storage usage

    } catch (error) {
      setStatus(prev => ({ ...prev, isDownloading: false, downloadProgress: 0 }));
      
      toast({
        title: "Download Failed",
        description: `Failed to download ${destinationName} guide`,
        variant: "destructive",
      });
      
      console.error('Download failed:', error);
    }
  }, [toast, loadOfflineGuides]);

  const deleteGuide = useCallback(async (guideId: string, destinationName: string) => {
    try {
      await offlineService.deleteOfflineGuide(guideId);
      setStatus(prev => ({
        ...prev,
        guides: prev.guides.filter(g => g.id !== guideId)
      }));

      toast({
        title: "Guide Deleted",
        description: `${destinationName} offline guide has been removed`,
      });

      await loadOfflineGuides(); // Refresh storage usage

    } catch (error) {
      toast({
        title: "Delete Failed",
        description: `Failed to delete ${destinationName} guide`,
        variant: "destructive",
      });
      
      console.error('Delete failed:', error);
    }
  }, [toast, loadOfflineGuides]);

  const clearAllOfflineData = useCallback(async () => {
    try {
      await offlineService.clearOfflineData();
      setStatus(prev => ({
        ...prev,
        guides: [],
        storageUsage: { used: 0, available: 0 }
      }));

      toast({
        title: "Offline Data Cleared",
        description: "All offline guides and maps have been removed",
      });

    } catch (error) {
      toast({
        title: "Clear Failed",
        description: "Failed to clear offline data",
        variant: "destructive",
      });
      
      console.error('Clear failed:', error);
    }
  }, [toast]);

  const getOfflineGuide = useCallback(async (destinationId: number): Promise<OfflineGuide | null> => {
    return await offlineService.getOfflineGuide(destinationId);
  }, []);

  const isGuideDownloaded = useCallback((destinationId: number): boolean => {
    return status.guides.some(guide => guide.destinationId === destinationId);
  }, [status.guides]);

  const formatStorageSize = useCallback((bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }, []);

  // Initialize and setup event listeners
  useEffect(() => {
    const initialize = async () => {
      await offlineService.initialize();
      await loadOfflineGuides();
      await updateOnlineStatus();
    };

    initialize();

    // Listen for online/offline events
    const handleOnline = () => updateOnlineStatus();
    const handleOffline = () => updateOnlineStatus();

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check online status periodically
    const statusInterval = setInterval(updateOnlineStatus, 30000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(statusInterval);
    };
  }, [loadOfflineGuides, updateOnlineStatus]);

  return {
    ...status,
    downloadGuide,
    deleteGuide,
    clearAllOfflineData,
    getOfflineGuide,
    isGuideDownloaded,
    formatStorageSize,
    refreshGuides: loadOfflineGuides,
    refreshOnlineStatus: updateOnlineStatus
  };
}