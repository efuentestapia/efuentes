import * as tf from '@tensorflow/tfjs';
import { aiService } from './aiService';
import { AnalysisResult, SentimentAnalysis, EntityRecognition, ThemeAnalysis } from '../types/ai';

class AdvancedAIService {
  async performSentimentAnalysis(text: string): Promise<SentimentAnalysis> {
    const result = await aiService.performAnalysis(text, 'sentiment');
    return {
      sentiment: result[0] > 0.5 ? 'positive' : 'negative',
      score: result[0]
    };
  }

  async performEntityRecognition(text: string): Promise<EntityRecognition[]> {
    const result = await aiService.performAnalysis(text, 'ner');
    return result.map((entity: number[], index: number) => ({
      text: text.split(' ')[index],
      type: this.getEntityType(entity),
      confidence: Math.max(...entity)
    }));
  }

  async performThemeAnalysis(text: string): Promise<ThemeAnalysis> {
    const result = await aiService.performAnalysis(text, 'theme');
    const themes = ['Love', 'Faith', 'Redemption', 'Justice', 'Wisdom'];
    return {
      mainTheme: themes[result.indexOf(Math.max(...result))],
      themeScores: themes.reduce((acc, theme, index) => {
        acc[theme] = result[index];
        return acc;
      }, {} as Record<string, number>)
    };
  }

  async performCustomAnalysis(text: string, analysisType: string): Promise<AnalysisResult> {
    const result = await aiService.performAnalysis(text, analysisType);
    return {
      type: analysisType,
      result: result
    };
  }

  private getEntityType(entityVector: number[]): string {
    const entityTypes = ['PERSON', 'LOCATION', 'ORGANIZATION', 'MISC'];
    const maxIndex = entityVector.indexOf(Math.max(...entityVector));
    return entityTypes[maxIndex];
  }
}

export const advancedAIService = new AdvancedAIService();

