import Dexie from 'dexie';

interface Note {
  id?: number;
  content: string;
  verseReference: string;
  lastModified: Date;
}

interface ExegesisResult {
  id?: number;
  verseReference: string;
  analysis: any;
  lastModified: Date;
}

interface MapData {
  id?: number;
  mapName: string;
  data: any;
  lastModified: Date;
}

class ExegesisDatabase extends Dexie {
  notes: Dexie.Table<Note, number>;
  exegesisResults: Dexie.Table<ExegesisResult, number>;
  mapData: Dexie.Table<MapData, number>;

  constructor() {
    super('ExegesisDatabase');
    this.version(1).stores({
      notes: '++id, verseReference, lastModified',
      exegesisResults: '++id, verseReference, lastModified',
      mapData: '++id, mapName, lastModified'
    });
    this.notes = this.table('notes');
    this.exegesisResults = this.table('exegesisResults');
    this.mapData = this.table('mapData');
  }
}

const db = new ExegesisDatabase();

export const databaseService = {
  async addNote(note: Note): Promise<number> {
    return await db.notes.add(note);
  },

  async getNotes(): Promise<Note[]> {
    return await db.notes.toArray();
  },

  async updateNote(id: number, updates: Partial<Note>): Promise<number> {
    return await db.notes.update(id, updates);
  },

  async deleteNote(id: number): Promise<void> {
    await db.notes.delete(id);
  },

  async addExegesisResult(result: ExegesisResult): Promise<number> {
    return await db.exegesisResults.add(result);
  },

  async getExegesisResults(): Promise<ExegesisResult[]> {
    return await db.exegesisResults.toArray();
  },

  async getExegesisResultByReference(verseReference: string): Promise<ExegesisResult | undefined> {
    return await db.exegesisResults.where('verseReference').equals(verseReference).first();
  },

  async addMapData(mapData: MapData): Promise<number> {
    return await db.mapData.add(mapData);
  },

  async getMapData(mapName: string): Promise<MapData | undefined> {
    return await db.mapData.where('mapName').equals(mapName).first();
  },

  async getAllMapData(): Promise<MapData[]> {
    return await db.mapData.toArray();
  }
};

