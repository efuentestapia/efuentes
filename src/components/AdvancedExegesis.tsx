import React, { useState, useEffect } from 'react';
import { databaseService } from '../services/databaseService';
import { advancedAIService } from '../services/advancedAIService';

interface ExegesisResult {
  verseReference: string;
  analysis: any;
  lastModified: Date;
}

const AdvancedExegesis: React.FC = () => {
  const [verseReference, setVerseReference] = useState('');
  const [exegesisResult, setExegesisResult] = useState<ExegesisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCachedResult = async () => {
      if (verseReference) {
        const cachedResult = await databaseService.getExegesisResultByReference(verseReference);
        if (cachedResult) {
          setExegesisResult(cachedResult);
        } else {
          setExegesisResult(null);
        }
      }
    };
    loadCachedResult();
  }, [verseReference]);

  const handleExegesis = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await advancedAIService.performExegesis(verseReference);
      const exegesisResult: ExegesisResult = {
        verseReference,
        analysis: result,
        lastModified: new Date()
      };
      await databaseService.addExegesisResult(exegesisResult);
      setExegesisResult(exegesisResult);
    } catch (error) {
      console.error('Exegesis error:', error);
      setError('An error occurred while performing exegesis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="advanced-exegesis">
      <h2>Advanced Exegesis</h2>
      <input
        type="text"
        value={verseReference}
        onChange={(e) => setVerseReference(e.target.value)}
        placeholder="Enter verse reference (e.g., John 3:16)"
      />
      <button onClick={handleExegesis} disabled={isLoading || !verseReference}>
        {isLoading ? 'Analyzing...' : 'Perform Exegesis'}
      </button>
      {error && <p className="error">{error}</p>}
      {exegesisResult && (
        <div className="exegesis-result">
          <h3>Exegesis for {exegesisResult.verseReference}</h3>
          <pre>{JSON.stringify(exegesisResult.analysis, null, 2)}</pre>
          <p>Last updated: {exegesisResult.lastModified.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default AdvancedExegesis;

