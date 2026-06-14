import React, { useState, useEffect } from 'react';
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { dataService } from '../services/dataService';

const BibleReader: React.FC = () => {
  const [book, setBook] = useState('Genesis');
  const [chapter, setChapter] = useState(1);
  const [verse, setVerse] = useState(1);
  const [bibleText, setBibleText] = useState('');
  const [notes, setNotes] = useState<{ id: number; content: string }[]>([]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    loadBibleVerse();
    loadNotes();
  }, [book, chapter, verse]);

  const loadBibleVerse = async () => {
    try {
      const verseData = await dataService.getBibleVerse(book, chapter, verse);
      setBibleText(verseData.text);
    } catch (error) {
      console.error('Error loading Bible verse:', error);
      setBibleText('Error loading verse. Please try again.');
    }
  };

  const loadNotes = async () => {
    try {
      const verseData = await dataService.getBibleVerse(book, chapter, verse);
      if (verseData && verseData.id) {
        const noteData = await dataService.getNotes(verseData.id);
        setNotes(noteData);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const handleAddNote = async () => {
    if (newNote.trim()) {
      try {
        const verseData = await dataService.getBibleVerse(book, chapter, verse);
        if (verseData && verseData.id) {
          await dataService.saveNote({ verseId: verseData.id, content: newNote });
          setNewNote('');
          loadNotes();
        }
      } catch (error) {
        console.error('Error saving note:', error);
      }
    }
  };

  return (
    <div className="responsive-padding">
      <h2 className="responsive-text font-bold mb-4">Bible Reader</h2>
      <div className="flex space-x-4 mb-4">
        <Select
          value={book}
          onValueChange={setBook}
          options={[
            { value: 'Genesis', label: 'Genesis' },
            { value: 'Exodus', label: 'Exodus' },
            // Add more books...
          ]}
        />
        <Select
          value={chapter.toString()}
          onValueChange={(value) => setChapter(parseInt(value))}
          options={Array.from({ length: 50 }, (_, i) => ({ value: (i + 1).toString(), label: (i + 1).toString() }))}
        />
        <Select
          value={verse.toString()}
          onValueChange={(value) => setVerse(parseInt(value))}
          options={Array.from({ length: 30 }, (_, i) => ({ value: (i + 1).toString(), label: (i + 1).toString() }))}
        />
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <p className="responsive-text">{bibleText}</p>
      </div>
      <div className="mt-4">
        <h3 className="font-bold mb-2">Notes</h3>
        {notes.map((note) => (
          <div key={note.id} className="bg-gray-100 dark:bg-gray-700 p-2 rounded mb-2">
            {note.content}
          </div>
        ))}
        <div className="flex mt-2">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="flex-grow mr-2 p-2 border rounded"
            placeholder="Add a note..."
          />
          <Button onClick={handleAddNote}>Add Note</Button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <Button variant="outline" onClick={() => setVerse(verse > 1 ? verse - 1 : verse)}>Previous</Button>
        <Button variant="outline" onClick={() => setVerse(verse + 1)}>Next</Button>
      </div>
    </div>
  );
};

export default BibleReader;

