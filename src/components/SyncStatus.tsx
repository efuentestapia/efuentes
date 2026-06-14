import React, { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const SyncStatus: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      await dataService.syncData();
      setLastSyncTime(new Date());
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4">
      <Alert>
        <AlertTitle>Sync Status</AlertTitle>
        <AlertDescription>
          {isOnline ? 'Online' : 'Offline'}
          {lastSyncTime && ` - Last synced: ${lastSyncTime.toLocaleString()}`}
        </AlertDescription>
      </Alert>
      <Button
        onClick={handleSync}
        disabled={!isOnline || isSyncing}
        className="mt-2"
      >
        {isSyncing ? 'Syncing...' : 'Sync Now'}
      </Button>
    </div>
  );
};

export default SyncStatus;

