import { syncService } from '@/services/syncService';
import { databaseService } from '@/services/databaseService';

jest.mock('@/services/databaseService');

describe('Sync Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('syncData should prepare sync queue and process items', async () => {
    const mockNotes = [{ id: 1, type: 'note', data: { content: 'Test note' }, lastModified: new Date() }];
    const mockExegesis = [{ id: 2, type: 'exegesis', data: { analysis: 'Test analysis' }, lastModified: new Date() }];
    const mockMapData = [{ id: 3, type: 'map', data: { locations: [] }, lastModified: new Date() }];

    (databaseService.getNotes as jest.Mock).mockResolvedValue(mockNotes);
    (databaseService.getExegesisResults as jest.Mock).mockResolvedValue(mockExegesis);
    (databaseService.getAllMapData as jest.Mock).mockResolvedValue(mockMapData);

    const syncItemSpy = jest.spyOn(syncService as any, 'syncItem').mockResolvedValue(undefined);

    await syncService.syncData();

    expect(syncItemSpy).toHaveBeenCalledTimes(3);
    expect(syncItemSpy).toHaveBeenCalledWith(expect.objectContaining({ id: 1, type: 'note' }));
    expect(syncItemSpy).toHaveBeenCalledWith(expect.objectContaining({ id: 2, type: 'exegesis' }));
    expect(syncItemSpy).toHaveBeenCalledWith(expect.objectContaining({ id: 3, type: 'map' }));
  });

  test('syncItem should handle conflicts', async () => {
    const localItem = { id: 1, type: 'note', data: { content: 'Local note' }, lastModified: new Date(2023, 0, 1) };
    const serverItem = { id: 1, type: 'note', data: { content: 'Server note' }, lastModified: new Date(2023, 0, 2) };

    (syncService as any).fetchServerData = jest.fn().mockResolvedValue(serverItem);
    const resolveConflictSpy = jest.spyOn(syncService as any, 'resolveConflict').mockResolvedValue(undefined);

    await (syncService as any).syncItem(localItem);

    expect(resolveConflictSpy).toHaveBeenCalledWith(localItem, serverItem);
  });

  test('resolveNoteConflict should merge note contents', async () => {
    const localItem = { id: 1, type: 'note', data: { content: 'Local note' }, lastModified: new Date(2023, 0, 1) };
    const serverItem = { id: 1, type: 'note', data: { content: 'Server note' }, lastModified: new Date(2023, 0, 2) };

    await (syncService as any).resolveNoteConflict(localItem, serverItem);

    expect(databaseService.updateNote).toHaveBeenCalledWith(1, expect.objectContaining({
      content: expect.stringContaining('Local note'),
      content: expect.stringContaining('Server note'),
    }));
  });
});

