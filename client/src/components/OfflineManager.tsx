import React from 'react';
import { Download, Trash2, Wifi, WifiOff, HardDrive, Map } from 'lucide-react';
import { useOffline } from '../hooks/useOffline';
import { useTranslation } from '../lib/translations';

interface OfflineManagerProps {
  destinationId?: number;
  destinationName?: string;
}

export default function OfflineManager({ destinationId, destinationName }: OfflineManagerProps) {
  const { t } = useTranslation();
  const {
    isOnline,
    isDownloading,
    downloadProgress,
    guides,
    storageUsage,
    downloadGuide,
    deleteGuide,
    clearAllOfflineData,
    isGuideDownloaded,
    formatStorageSize
  } = useOffline();

  const handleDownload = () => {
    if (destinationId && destinationName) {
      downloadGuide(destinationId, destinationName);
    }
  };

  const handleDelete = (guideId: string, guideName: string) => {
    deleteGuide(guideId, guideName);
  };

  const storagePercentage = storageUsage.available > 0 
    ? (storageUsage.used / storageUsage.available) * 100 
    : 0;

  // Single destination view
  if (destinationId && destinationName) {
    const isDownloaded = isGuideDownloaded(destinationId);
    const currentGuide = guides.find(g => g.destinationId === destinationId);

    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Map className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {t('offline.guide_for')} {destinationName}
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-green-500" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-500" />
            )}
            <span className="text-sm text-gray-500">
              {isOnline ? t('offline.online') : t('offline.offline')}
            </span>
          </div>
        </div>

        {isDownloaded ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                  {t('offline.guide_available')}
                </p>
                {currentGuide && (
                  <p className="text-xs text-green-600 dark:text-green-400">
                    {t('offline.downloaded_on')} {new Date(currentGuide.downloadedAt).toLocaleDateString()}
                    {' • '}{formatStorageSize(currentGuide.size)}
                  </p>
                )}
              </div>
              {currentGuide && (
                <button
                  onClick={() => handleDelete(currentGuide.id, destinationName)}
                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title={t('offline.delete_guide')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {isDownloading ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('offline.downloading')}...
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    {downloadProgress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleDownload}
                disabled={!isOnline}
                className="w-full flex items-center justify-center space-x-2 p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                <span>{t('offline.download_guide')}</span>
              </button>
            )}
            
            {!isOnline && (
              <p className="text-xs text-amber-600 dark:text-amber-400 text-center">
                {t('offline.internet_required')}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  // Full offline manager view
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <HardDrive className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t('offline.manager_title')}
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          {isOnline ? (
            <Wifi className="w-4 h-4 text-green-500" />
          ) : (
            <WifiOff className="w-4 h-4 text-red-500" />
          )}
          <span className="text-sm text-gray-500">
            {isOnline ? t('offline.online') : t('offline.offline')}
          </span>
        </div>
      </div>

      {/* Storage Usage */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('offline.storage_usage')}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {formatStorageSize(storageUsage.used)} / {formatStorageSize(storageUsage.available)}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              storagePercentage > 80 ? 'bg-red-500' : 
              storagePercentage > 60 ? 'bg-amber-500' : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(storagePercentage, 100)}%` }}
          />
        </div>
      </div>

      {/* Downloaded Guides */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {t('offline.downloaded_guides')} ({guides.length})
          </h3>
          {guides.length > 0 && (
            <button
              onClick={clearAllOfflineData}
              className="text-sm text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1 rounded-lg transition-colors"
            >
              {t('offline.clear_all')}
            </button>
          )}
        </div>

        {guides.length === 0 ? (
          <div className="text-center py-8">
            <Map className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400">
              {t('offline.no_guides')}
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              {t('offline.download_instructions')}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {guide.destinationName}
                  </h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <span>
                      {t('offline.downloaded_on')} {new Date(guide.downloadedAt).toLocaleDateString()}
                    </span>
                    <span>•</span>
                    <span>{formatStorageSize(guide.size)}</span>
                    <span>•</span>
                    <span>{t('offline.version')} {guide.version}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(guide.id, guide.destinationName)}
                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title={t('offline.delete_guide')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Download Tips */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
          {t('offline.tips_title')}
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
          <li>• {t('offline.tip_wifi')}</li>
          <li>• {t('offline.tip_storage')}</li>
          <li>• {t('offline.tip_updates')}</li>
        </ul>
      </div>
    </div>
  );
}