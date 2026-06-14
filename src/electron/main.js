const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const db = require('./database');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../out/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle('get-bible-verse', async (event, book, chapter, verse) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM bible_verses WHERE book = ? AND chapter = ? AND verse = ?', [book, chapter, verse], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
});

ipcMain.handle('save-note', async (event, note) => {
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO notes (verse_id, content) VALUES (?, ?)', [note.verseId, note.content], function(err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
});

ipcMain.handle('get-notes', async (event, verseId) => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM notes WHERE verse_id = ?', [verseId], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
});

ipcMain.handle('sync-data', async () => {
  // Implement differential sync logic here
  console.log('Syncing data...');
  // For now, we'll just log the sync queue
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM sync_queue', [], (err, rows) => {
      if (err) reject(err);
      else {
        console.log('Sync queue:', rows);
        resolve();
      }
    });
  });
});

