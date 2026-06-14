import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

const AdvancedSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('keyword');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWords, setWholeWords] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implementar lógica de búsqueda aquí
    console.log('Búsqueda:', { searchTerm, searchType, caseSensitive, wholeWords });
  };

  return (
    <form onSubmit={handleSearch} className="max-w-2xl mx-auto p-4">
      <div className="mb-4">
        <Input
          type="text"
          placeholder="Ingrese términos de búsqueda"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full"
        />
      </div>
      <div className="flex justify-between mb-4">
        <Select
          value={searchType}
          onValueChange={setSearchType}
          options={[
            { value: 'keyword', label: 'Palabra clave' },
            { value: 'phrase', label: 'Frase exacta' },
            { value: 'regex', label: 'Expresión regular' },
          ]}
        />
        <div className="flex items-center">
          <Checkbox
            id="caseSensitive"
            checked={caseSensitive}
            onCheckedChange={(checked) => setCaseSensitive(checked as boolean)}
          />
          <label htmlFor="caseSensitive" className="ml-2">Sensible a mayúsculas</label>
        </div>
        <div className="flex items-center">
          <Checkbox
            id="wholeWords"
            checked={wholeWords}
            onCheckedChange={(checked) => setWholeWords(checked as boolean)}
          />
          <label htmlFor="wholeWords" className="ml-2">Palabras completas</label>
        </div>
      </div>
      <Button type="submit" className="w-full">
        <Search className="mr-2" size={16} />
        Buscar
      </Button>
    </form>
  );
};

export default AdvancedSearch;

