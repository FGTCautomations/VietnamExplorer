// Offline functionality has been removed as requested
export function useOffline() {
  return {
    isOnline: true,
    isDownloading: false,
    downloadProgress: 0,
    guides: [],
    storageUsage: { used: 0, available: 0 },
    downloadGuide: () => {},
    deleteGuide: () => {},
    clearAllOfflineData: () => {},
    isGuideDownloaded: () => false,
    formatStorageSize: (bytes: number) => '0 KB'
  };
}