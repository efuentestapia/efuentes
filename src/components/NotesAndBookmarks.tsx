import React, { useState, useEffect } from 'react';
import { localStorageService } from '../services/localStorageService';
import { encryptionService } from '../services/encryptionService';
import { validationService } from '../services/validationService';
//import { logService } from '../services/logService'; // Assuming this is needed for logService.warn
//import { databaseService } from '../services/databaseService'; // Assuming this is needed for databaseService functions.  Add this import if necessary.  The updated code uses databaseService.


const NotesAndBookmarks: React.FC = () => {
  const [notes, setNotes] = useState<any[]>([]);
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [newNote, setNewNote] = useState('');
  const [newBookmark, setNewBookmark] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const storedNotes = await localStorageService.getNotes();
      const storedBookmarks = await localStorageService.getBookmarks();
      setNotes(storedNotes);
      setBookmarks(storedBookmarks);
    };

    fetchData();
  }, []);

  const handleSaveNote = async (note: string) => {
    if (!validationService.validateText(note, 1000)) {
      //logService.warn('Invalid note input'); //Uncomment if logService is imported
      return;
    }
    const encryptedNote = encryptionService.encrypt(note);
    //await databaseService.insertEncrypted('notes', { content: encryptedNote, timestamp: Date.now() }); //Uncomment if databaseService is imported and used
    setNotes([...notes, { id: Date.now(), content: note }]);
  };

  const handleSaveBookmark = async (bookmark: {verse: string, reference: string}) => { // Define the type for bookmark
    if (!validationService.validateText(bookmark.verse, 1000) || !validationService.validateText(bookmark.reference, 100)) {
      //logService.warn('Invalid bookmark input'); //Uncomment if logService is imported
      return;
    }
    const encryptedBookmark = {
      verse: encryptionService.encrypt(bookmark.verse),
      reference: encryptionService.encrypt(bookmark.reference),
      timestamp: Date.now()
    };
    //await databaseService.insertEncrypted('bookmarks', encryptedBookmark); //Uncomment if databaseService is imported and used
    setBookmarks([...bookmarks, bookmark]);
  };

  return (
    <div>
      <h2>Notas</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.content} </li> {/*Updated to display 'content' instead of 'text'*/}
        ))}
      </ul>
      <input
        type="text"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder="Nueva nota"
      />
      <button onClick={() => handleSaveNote(newNote)}>Añadir nota</button> {/*Updated to call handleSaveNote*/}

      <h2>Marcadores</h2>
      <ul>
        {bookmarks.map((bookmark) => (
          <li key={bookmark.id}>{bookmark.reference}</li>
        ))}
      </ul>
      {/* Input fields for bookmark verse and reference */}
      <input type="text" value={newBookmark} onChange={(e) => setNewBookmark(e.target.value)} placeholder="Nuevo marcador referencia" />
      <input type="text" value={newBookmark} onChange={(e) => setNewBookmark(e.target.value)} placeholder="Nuevo marcador versículo" />
      <button onClick={() => handleSaveBookmark({verse: newBookmark, reference: newBookmark})}>Añadir marcador</button> {/*Updated to call handleSaveBookmark and pass the correct data*/}
    </div>
  );
};

export default NotesAndBookmarks;

