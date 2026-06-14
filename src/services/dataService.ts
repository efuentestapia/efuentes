// ... (previous imports and interfaces)

interface Highlight {
  id?: number;
  verseId: number;
  color: string;
}

interface ReadingProgress {
  id?: number;
  userId: number;
  book: string;
  chapter: number;
  verse: number;
}

class DataService {
  // ... (previous methods)

  async saveHighlight(highlight: Highlight): Promise<number> {
    return ipcRenderer.invoke('save-highlight', highlight);
  }

  async getHighlights(verseId: number): Promise<Highlight[]> {
    return ipcRenderer.invoke('get-highlights', verseId);
  }

  async updateReadingProgress(progress: ReadingProgress): Promise<void> {
    return ipcRenderer.invoke('update-reading-progress', progress);
  }

  async getReadingProgress(userId: number): Promise<ReadingProgress> {
    return ipcRenderer.invoke('get-reading-progress', userId);
  }

  async searchOffline(query: string): Promise<BibleVerse[]> {
    return ipcRenderer.invoke('search-offline', query);
  }

  async exportUserData(): Promise<Blob> {
    return ipcRenderer.invoke('export-user-data');
  }

  async importUserData(data: Blob): Promise<void> {
    return ipcRenderer.invoke('import-user-data', data);
  }
}

export const dataService = new DataService();

