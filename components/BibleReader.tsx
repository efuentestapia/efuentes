import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const BibleReader: React.FC = () => {
  const [book, setBook] = useState('Genesis');
  const [chapter, setChapter] = useState(1);
  const [verse, setVerse] = useState(1);
  const [text, setText] = useState('En el principio creó Dios los cielos y la tierra.');

  const handlePrevious = () => {
    // Lógica para ir al versículo anterior
  };

  const handleNext = () => {
    // Lógica para ir al siguiente versículo
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <Select
          value={book}
          onValueChange={setBook}
          options={[
            { value: 'Genesis', label: 'Génesis' },
            { value: 'Exodus', label: 'Éxodo' },
            // Añadir más libros aquí
          ]}
        />
        <div className="flex items-center">
          <Input
            type="number"
            value={chapter}
            onChange={(e) => setChapter(Number(e.target.value))}
            className="w-16 mr-2"
          />
          <span>:</span>
          <Input
            type="number"
            value={verse}
            onChange={(e) => setVerse(Number(e.target.value))}
            className="w-16 ml-2"
          />
        </div>
      </div>
      <div className="bg-white shadow-lg rounded-lg p-6 mb-4">
        <p className="text-lg leading-relaxed">{text}</p>
      </div>
      <div className="flex justify-between">
        <Button onClick={handlePrevious} variant="outline">
          <ChevronLeft className="mr-2" size={16} />
          Anterior
        </Button>
        <Button onClick={handleNext} variant="outline">
          Siguiente
          <ChevronRight className="ml-2" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default BibleReader;

