import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import { loadModelFromIndexedDB, saveModelToIndexedDB } from '../utils/indexedDBUtils';
import { SentencePieceTokenizer } from '../utils/sentencePieceTokenizer';

class EnhancedTensorflowService {
  private morphologicalModel: tf.GraphModel | null = null;
  private classificationModel: tf.GraphModel | null = null;
  private tokenizer: SentencePieceTokenizer;

  constructor() {
    this.tokenizer = new SentencePieceTokenizer();
    this.initializeModels();
  }

  private async initializeModels() {
    try {
      this.morphologicalModel = await this.loadModel('morphological_model');
      this.classificationModel = await this.loadModel('classification_model');
      console.log('Enhanced TensorFlow.js models initialized successfully');
    } catch (error) {
      console.error('Error initializing enhanced TensorFlow.js models:', error);
    }
  }

  private async loadModel(modelName: string): Promise<tf.GraphModel> {
    let model = await loadModelFromIndexedDB(modelName);
    if (!model) {
      model = await tf.loadGraphModel(`/models/${modelName}_quantized/model.json`);
      await saveModelToIndexedDB(modelName, model);
    }
    return model;
  }

  async analyzeMorphology(text: string): Promise<string[]> {
    return tf.tidy(() => {
      if (!this.morphologicalModel) {
        throw new Error('Enhanced morphological model not loaded');
      }

      const inputTensor = this.tokenizer.tokenize(text);
      const prediction = this.morphologicalModel.predict(inputTensor) as tf.Tensor;
      return this.decodePrediction(prediction);
    });
  }

  async classifyText(text: string): Promise<string> {
    return tf.tidy(() => {
      if (!this.classificationModel) {
        throw new Error('Enhanced classification model not loaded');
      }

      const inputTensor = this.tokenizer.tokenize(text);
      const prediction = this.classificationModel.predict(inputTensor) as tf.Tensor;
      const classIndex = prediction.argMax(1).dataSync()[0];
      return this.getClassName(classIndex);
    });
  }

  private decodePrediction(prediction: tf.Tensor): string[] {
    const morphTags = ['NOUN', 'VERB', 'ADJ', 'ADV', /* ... */];
    return Array.from(prediction.argMax(1).dataSync()).map(index => morphTags[index]);
  }

  private getClassName(index: number): string {
    const classes = ['Narrative', 'Poetry', 'Prophecy', 'Epistle', 'Apocalyptic'];
    return classes[index] || 'Unknown';
  }

  async updateModelsIfNeeded() {
    if (navigator.onLine) {
      // Lógica para verificar y actualizar modelos si hay nuevas versiones disponibles
    }
  }
}

export const enhancedTensorflowService = new EnhancedTensorflowService();

