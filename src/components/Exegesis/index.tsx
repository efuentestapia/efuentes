import React, { useState } from 'react';
import { aiService } from '../../services/aiService';

const Exegesis: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleExegesis = async () => {
    setIsLoading(true);
    try {
      const exegesisResult = await aiService.performExegesis(text);
      setResult(exegesisResult);
    } catch (error) {
      console.error('Error performing exegesis:', error);
      setResult('Error performing exegesis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text for exegesis"
      />
      <button onClick={handleExegesis} disabled={isLoading}>
        {isLoading ? 'Analyzing...' : 'Perform Exegesis'}
      </button>
      {result && (
        <div>
          <h3>Exegesis Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default Exegesis;

