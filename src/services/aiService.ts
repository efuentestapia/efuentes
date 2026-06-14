import * as tf from '@tensorflow/tfjs';
import { loadGraphModel } from '@tensorflow/tfjs-converter';
import { tokenize } from '../models/ai/nlp/tokenizer';
import { analyzeSentiment } from '../models/ai/nlp/sentimentAnalysis';
import { extractThemes } from '../models/ai/exegesis/themeExtraction';
import { optimizeForDevice } from '../utils/modelOptimizer';

class AIService {
  private models: { [key: string]: tf.GraphModel } = {};
  private tokenizers: { [key: string]: any } = {};
  private modelSize: string = 'medium';

  async initialize(): Promise<void> {
    this.modelSize = await optimizeForDevice();
  }

  async loadModel(language: string): Promise<void> {
    if (!this.models[language]) {
      const modelPath = `models/${language}_sentiment_model_${this.modelSize}/model.json`;
      this.models[language] = await loadGraphModel(modelPath);
      
      const tokenizerPath = `models/${language}_sentiment_tokenizer/tokenizer.json`;
      const response = await fetch(tokenizerPath);
      this.tokenizers[language] = await response.json();
    }
  }

  async analyzeText(text: string, language: string) {
    if (!this.models[language]) {
      await this.loadModel(language);
    }

    const tokens = tokenize(text, this.tokenizers[language]);
    const sentiment = analyzeSentiment(text);
    const themes = await extractThemes(text, this.models[language]);

    return { tokens, sentiment, themes };
  }
}

export const aiService = new AIService();

