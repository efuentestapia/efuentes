import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import { loadModelFromIndexedDB, saveModelToIndexedDB } from '../utils/indexedDBUtils';
import { SentencePieceTokenizer } from '../utils/sentencePieceTokenizer';
import { performanceOptimizer } from './performance_optimizer';

class OptimizedTensorflowService {
  private morphologicalModel: tf.GraphModel | null = null;
  private classificationModel: tf.GraphModel | null = null;
  private tokenizer: SentencePieceTokenizer;

  constructor() {
    this.tokenizer = new SentencePieceTokenizer();
    this.initializeModels();
    performanceOptimizer.setEnvironmentVariables();
  }

  private async initializeModels() {
    try {
      this.morphologicalModel = await performanceOptimizer.optimizeModel('src/models/morphological_model_quantized');
      this.classificationModel = await performanceOptimizer.optimizeModel('src/models/classification_model_quantized');
      console.log('Optimized TensorFlow.js models initialized successfully');
    } catch (error) {
      console.error('Error initializing optimized TensorFlow.js models:', error);
    }
  }

  // ... rest of the class implementation remains the same
}

export const optimizedTensorflowService = new OptimizedTensorflowService();

