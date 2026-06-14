import React, { useState, useEffect } from 'react';
import { databaseService } from '../services/databaseService';

interface Note {
  id?: number;
  content: string;
  verseReference: string;
  lastModified: Date;
}

const Notes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState({ content: '', verseReference: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const loadedNotes = await databaseService.getNotes();
        setNotes(loadedNotes);
      } catch (err) {
        console.error('Error loading notes:', err);
        setError('Failed to load notes. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    loadNotes();
  }, []);

  const handleAddNote = async () => {
    if (newNote.content && newNote.verseReference) {
      const noteToAdd: Note = {
        ...newNote,
        lastModified: new Date()
      };
      try {
        const id = await databaseService.addNote(noteToAdd);
        setNotes([...notes, { ...noteToAdd, id }]);
        setNewNote({ content: '', verseReference: '' });
      } catch (err) {
        console.error('Error adding note:', err);
        setError('Failed to add note. Please try again.');
      }
    }
  };

  const handleDeleteNote = async (id: number) => {
    try {
      await databaseService.deleteNote(id);
      setNotes(notes.filter(note => note.id !== id));
    } catch (err) {
      console.error('Error deleting note:', err);
      setError('Failed to delete note. Please try again.');
    }
  };

  if (isLoading) {
    return <div>Loading notes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="notes">
      <h2>Notes</h2>
      <div className="add-note">
        <input
          type="text"
          placeholder="Verse reference"
          value={newNote.verseReference}
          onChange={(e) => setNewNote({ ...newNote, verseReference: e.target.value })}
        />
        <textarea
          placeholder="Note content"
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
        />
        <button onClick={handleAddNote}>Add Note</button>
      </div>
      <div className="note-list">
        {notes.map(note => (
          <div key={note.id} className="note-item">
            <h3>{note.verseReference}</h3>
            <p>{note.content}</p>
            <p>Last modified: {note.lastModified.toLocaleString()}</p>
            <button onClick={() => note.id && handleDeleteNote(note.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;

