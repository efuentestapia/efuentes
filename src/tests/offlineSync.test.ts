import { databaseService } from '../services/databaseService';
import { syncService } from '../services/syncService';
import { advancedAIService } from '../services/advancedAIService';

jest.mock('../services/databaseService');
jest.mock('../services/advancedAIService');

describe('Offline Functionality and Sync', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should save and retrieve notes offline', async () => {
    const note = { content: 'Test note', verseReference: 'John 3:16', lastModified: new Date() };
    await databaseService.addNote(note);
    const notes = await databaseService.getNotes();
    expect(notes).toContainEqual(expect.objectContaining(note));
  });

  test('should perform exegesis offline using cached AI model', async () => {
    const verseReference = 'John 3:16';
    const mockAnalysis = { sentiment: 'positive', themes: ['love', 'salvation'] };
    (advancedAIService.performExegesis as jest.Mock).mockResolvedValue(mockAnalysis);

    const result = await advancedAIService.performExegesis(verseReference);
    expect(result).toEqual(mockAnalysis);
  });

  test('should handle sync conflicts for notes', async () => {
    const localNote = { id: 1, content: 'Local update', verseReference: 'John 3:16', lastModified: new Date(2023, 0, 1) };
    const serverNote = { id: 1, content: 'Server update', verseReference: 'John 3:16', lastModified: new Date(2023, 0, 2) };

    (databaseService.getNotes as jest.Mock).mockResolvedValue([localNote]);
    (syncService as any).fetchServerData = jest.fn().mockResolvedValue({ type: 'note', data: serverNote });
    (syncService as any).updateServer = jest.fn();

    await syncService.syncData();

    expect(databaseService.updateNote).toHaveBeenCalledWith(1, expect.objectContaining({
      content: expect.stringContaining('Local update'),
      content: expect.stringContaining('Server update'),
    }));
  });

  test('should sync map data when online', async () => {
    const mapDataToSync = { id: 1, mapName: 'biblicalLocations', data: [{ name: 'Jerusalem', lat: 31.7683, lng: 35.2137 }], lastModified: new Date() };
    (databaseService.getAllMapData as jest.Mock).mockResolvedValue([mapDataToSync]);
    (syncService as any).updateServer = jest.fn();

    await syncService.syncData();

    expect((syncService as any).updateServer).toHaveBeenCalledWith(expect.objectContaining({
      type: 'map',
      data: mapDataToSync
    }));
  });

  test('should handle offline mode for interactive maps', async () => {
    const mockMapData = {
      mapName: 'biblicalLocations',
      data: [{ name: 'Jerusalem', lat: 31.7683, lng: 35.2137 }],
      lastModified: new Date()
    };
    (databaseService.getMapData as jest.Mock).mockResolvedValue(mockMapData);

    const result = await databaseService.getMapData('biblicalLocations');
    expect(result).toEqual(mockMapData);
  });
});

