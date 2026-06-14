// ... (previous code)

function createTables() {
  // ... (previous tables)

  db.run(`CREATE TABLE IF NOT EXISTS highlights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    verse_id INTEGER,
    color TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (verse_id) REFERENCES bible_verses (id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS reading_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    book TEXT,
    chapter INTEGER,
    verse INTEGER,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS search_index (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT,
    verse_id INTEGER,
    FOREIGN KEY (verse_id) REFERENCES bible_verses (id)
  )`);
}

// ... (rest of the file)

