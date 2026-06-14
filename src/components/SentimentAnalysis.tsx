import React, { useState, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const SentimentAnalysis: React.FC = () => {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('en');
  const [sentiment, setSentiment] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeSentiment = async () => {
    setIsAnalyzing(true);
    try {
      const result = await aiService.analyzeSentiment(text, language);
      setSentiment(result);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSentimentLabel = (sentiment: number | null) => {
    switch (sentiment) {
      case 0: return 'Very Negative';
      case 1: return 'Negative';
      case 2: return 'Neutral';
      case 3: return 'Positive';
      case 4: return 'Very Positive';
      default: return 'Unknown';
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Sentiment Analysis</h2>
      <Select
        value={language}
        onValueChange={setLanguage}
        options={[
          { value: 'en', label: 'English' },
          { value: 'es', label: 'Spanish' },
          { value: 'grc', label: 'Greek' },
          { value: 'heb', label: 'Hebrew' },
        ]}
      />
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to analyze"
        className="mt-2"
      />
      <Button onClick={analyzeSentiment} disabled={isAnalyzing} className="mt-2">
        {isAnalyzing ? 'Analyzing...' : 'Analyze Sentiment'}
      </Button>
      {sentiment !== null && (
        <div className="mt-4">
          <p>Sentiment: {getSentimentLabel(sentiment)}</p>
        </div>
      )}
    </div>
  );
};

export default SentimentAnalysis;

