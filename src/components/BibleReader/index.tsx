import React, { useState, useEffect } from 'react';
import { FixedSizeList as List } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { databaseService } from '../../services/databaseService';

interface Verse {
  id: number;
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

const BibleReader: React.FC = () => {
  const [book, setBook] = useState('Genesis');
  const [chapter, setChapter] = useState(1);
  const [verses, setVerses] = useState<Verse[]>([]);

  useEffect(() => {
    const fetchVerses = async () => {
      const fetchedVerses = await databaseService.query(
        'SELECT * FROM bible_verses WHERE book = ? AND chapter = ? ORDER BY verse',
        [book, chapter]
      );
      setVerses(fetchedVerses);
    };
    fetchVerses();
  }, [book, chapter]);

  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <span>{verses[index].verse}.</span> {verses[index].text}
    </div>
  );

  return (
    <div>
      <select value={book} onChange={(e) => setBook(e.target.value)}>
        {/* Add book options */}
      </select>
      <select value={chapter} onChange={(e) => setChapter(Number(e.target.value))}>
        {/* Add chapter options */}
      </select>
      <AutoSizer>
        {({ height, width }) => (
          <List
            height={height}
            itemCount={verses.length}
            itemSize={50}
            width={width}
          >
            {Row}
          </List>
        )}
      </AutoSizer>
    </div>
  );
};

export default BibleReader;

