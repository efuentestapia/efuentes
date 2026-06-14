import { Chart, ChartConfiguration } from 'chart.js';
import { logService } from './logService';

class ChartService {
  private worker: Worker | null = null;

  constructor() {
    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('../workers/chartWorker.ts', import.meta.url));
    }
  }

  private async processInWorker(action: string, data: any): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.worker) {
        reject(new Error('Web Workers are not supported in this environment'));
        return;
      }

      this.worker.onmessage = (event) => resolve(event.data);
      this.worker.onerror = (error) => reject(error);
      this.worker.postMessage({ action, data });
    });
  }

  async createWordFrequencyChart(text: string): Promise<ChartConfiguration> {
    try {
      logService.info('Creating word frequency chart', { textLength: text.length });
      const startTime = performance.now();
      const chartData = await this.processInWorker('wordFrequency', text);
      const endTime = performance.now();
      logService.info('Word frequency chart created', { duration: endTime - startTime });
      return chartData;
    } catch (error) {
      logService.error('Error creating word frequency chart', error);
      throw error;
    }
  }

  async createSentimentAnalysisChart(text: string): Promise<ChartConfiguration> {
    try {
      logService.info('Creating sentiment analysis chart', { textLength: text.length });
      const startTime = performance.now();
      const chartData = await this.processInWorker('sentimentAnalysis', text);
      const endTime = performance.now();
      logService.info('Sentiment analysis chart created', { duration: endTime - startTime });
      return chartData;
    } catch (error) {
      logService.error('Error creating sentiment analysis chart', error);
      throw error;
    }
  }
}

export const chartService = new ChartService();

