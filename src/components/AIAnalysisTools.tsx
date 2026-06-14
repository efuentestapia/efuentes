import React, { useState } from 'react';
import { advancedAIService } from '../services/advancedAIService';
import { SentimentAnalysis, EntityRecognition, ThemeAnalysis, AnalysisResult } from '../types/ai';

const AIAnalysisTools: React.FC = () => {
  const [text, setText] = useState('');
  const [sentimentResult, setSentimentResult] = useState<SentimentAnalysis | null>(null);
  const [entityResult, setEntityResult] = useState<EntityRecognition[] | null>(null);
  const [themeResult, setThemeResult] = useState<ThemeAnalysis | null>(null);
  const [customResult, setCustomResult] = useState<AnalysisResult | null>(null);

  const handleSentimentAnalysis = async () => {
    const result = await advancedAIService.performSentimentAnalysis(text);
    setSentimentResult(result);
  };

  const handleEntityRecognition = async () => {
    const result = await advancedAIService.performEntityRecognition(text);
    setEntityResult(result);
  };

  const handleThemeAnalysis = async () => {
    const result = await advancedAIService.performThemeAnalysis(text);
    setThemeResult(result);
  };

  const handleCustomAnalysis = async () => {
    const result = await advancedAIService.performCustomAnalysis(text, 'custom');
    setCustomResult(result);
  };

  return (
    <div className="ai-analysis-tools">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter biblical text for analysis"
      />
      <div className="button-group">
        <button onClick={handleSentimentAnalysis}>Analyze Sentiment</button>
        <button onClick={handleEntityRecognition}>Recognize Entities</button>
        <button onClick={handleThemeAnalysis}>Analyze Themes</button>
        <button onClick={handleCustomAnalysis}>Custom Analysis</button>
      </div>
      {sentimentResult && (
        <div className="result-section">
          <h3>Sentiment Analysis</h3>
          <p>Sentiment: {sentimentResult.sentiment}</p>
          <p>Score: {sentimentResult.score.toFixed(2)}</p>
        </div>
      )}
      {entityResult && (
        <div className="result-section">
          <h3>Entity Recognition</h3>
          <ul>
            {entityResult.map((entity, index) => (
              <li key={index}>
                {entity.text} - {entity.type} (Confidence: {entity.confidence.toFixed(2)})
              </li>
            ))}
          </ul>
        </div>
      )}
      {themeResult && (
        <div className="result-section">
          <h3>Theme Analysis</h3>
          <p>Main Theme: {themeResult.mainTheme}</p>
          <h4>Theme Scores:</h4>
          <ul>
            {Object.entries(themeResult.themeScores).map(([theme, score]) => (
              <li key={theme}>{theme}: {score.toFixed(2)}</li>
            ))}
          </ul>
        </div>
      )}
      {customResult && (
        <div className="result-section">
          <h3>Custom Analysis ({customResult.type})</h3>
          <pre>{JSON.stringify(customResult.result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default AIAnalysisTools;

