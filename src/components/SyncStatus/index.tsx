import React, { useState, useEffect } from 'react';
import { syncService } from '../../services/syncService';

const SyncStatus: React.FC = () => {
  const [unsyncedCount, setUnsyncedCount] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const updateUnsyncedCount = async () => {
      const count = await syncService.getUnsyncedItemsCount();
      setUnsyncedCount(count);
    };

    updateUnsyncedCount();
    const interval = setInterval(updateUnsyncedCount, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    await syncService.syncData();
    setIsSyncing(false);
    const count = await syncService.getUnsyncedItemsCount();
    setUnsyncedCount(count);
  };

  return (
    <div className="sync-status">
      <span>Unsynced items: {unsyncedCount}</span>
      <button onClick={handleManualSync} disabled={isSyncing}>
        {isSyncing ? 'Syncing...' : 'Sync Now'}
      </button>
    </div>
  );
};

export default SyncStatus;

