import { openDB, DBSchema } from 'idb';

interface BiblicalSoftwareDB extends DBSchema {
  bibleText: {
    key: string;
    value: {
      book: string;
      chapter: number;
      verse: number;
      text: string;
    };
  };
  notes: {
    key: string;
    value: {
      id: string;
      text: string;
      reference: string;
      timestamp: number;
    };
  };
  bookmarks: {
    key: string;
    value: {
      id: string;
      reference: string;
      timestamp: number;
    };
  };
  syncQueue: {
    key: string;
    value: {
      action: 'create' | 'update' | 'delete';
      type: 'note' | 'bookmark';
      data: any;
      timestamp: number;
    };
  };
}

const dbPromise = openDB<BiblicalSoftwareDB>('biblical-software-db', 1, {
  upgrade(db) {
    db.createObjectStore('bibleText', { keyPath: 'id' });
    db.createObjectStore('notes', { keyPath: 'id' });
    db.createObjectStore('bookmarks', { keyPath: 'id' });
    db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
  },
});

export const localStorageService = {
  async getBibleText(book: string, chapter: number, verse: number) {
    const db = await dbPromise;
    return db.get('bibleText', `${book}_${chapter}_${verse}`);
  },

  async setBibleText(book: string, chapter: number, verse: number, text: string) {
    const db = await dbPromise;
    await db.put('bibleText', { id: `${book}_${chapter}_${verse}`, book, chapter, verse, text });
  },

  async getNotes() {
    const db = await dbPromise;
    return db.getAll('notes');
  },

  async addNote(note: { id: string; text: string; reference: string; timestamp: number }) {
    const db = await dbPromise;
    await db.add('notes', note);
    await db.add('syncQueue', { action: 'create', type: 'note', data: note, timestamp: Date.now() });
  },

  async updateNote(note: { id: string; text: string; reference: string; timestamp: number }) {
    const db = await dbPromise;
    await db.put('notes', note);
    await db.add('syncQueue', { action: 'update', type: 'note', data: note, timestamp: Date.now() });
  },

  async deleteNote(id: string) {
    const db = await dbPromise;
    await db.delete('notes', id);
    await db.add('syncQueue', { action: 'delete', type: 'note', data: { id }, timestamp: Date.now() });
  },

  async getBookmarks() {
    const db = await dbPromise;
    return db.getAll('bookmarks');
  },

  async addBookmark(bookmark: { id: string; reference: string; timestamp: number }) {
    const db = await dbPromise;
    await db.add('bookmarks', bookmark);
    await db.add('syncQueue', { action: 'create', type: 'bookmark', data: bookmark, timestamp: Date.now() });
  },

  async deleteBookmark(id: string) {
    const db = await dbPromise;
    await db.delete('bookmarks', id);
    await db.add('syncQueue', { action: 'delete', type: 'bookmark', data: { id }, timestamp: Date.now() });
  },

  async getSyncQueue() {
    const db = await dbPromise;
    return db.getAll('syncQueue');
  },

  async clearSyncQueue() {
    const db = await dbPromise;
    await db.clear('syncQueue');
  },
};

