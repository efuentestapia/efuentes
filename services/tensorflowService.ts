import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import { loadModelFromIndexedDB, saveModelToIndexedDB } from '../utils/indexedDBUtils';

class TensorflowService {
  private morphologicalModel: tf.GraphModel | null = null;
  private classificationModel: tf.GraphModel | null = null;

  constructor() {
    this.initializeModels();
  }

  private async initializeModels() {
    try {
      this.morphologicalModel = await this.loadModel('morphological_model');
      this.classificationModel = await this.loadModel('classification_model');
      console.log('TensorFlow.js models initialized successfully');
    } catch (error) {
      console.error('Error initializing TensorFlow.js models:', error);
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
        throw new Error('Morphological model not loaded');
      }

      const inputTensor = this.textToTensor(text);
      const prediction = this.morphologicalModel.predict(inputTensor) as tf.Tensor;
      return this.decodePrediction(prediction);
    });
  }

  async classifyText(text: string): Promise<string> {
    return tf.tidy(() => {
      if (!this.classificationModel) {
        throw new Error('Classification model not loaded');
      }

      const inputTensor = this.textToTensor(text);
      const prediction = this.classificationModel.predict(inputTensor) as tf.Tensor;
      const classIndex = prediction.argMax(1).dataSync()[0];
      return this.getClassName(classIndex);
    });
  }

  private textToTensor(text: string): tf.Tensor {
    // Implementación simplificada, necesita mejoras
    const sequence = text.toLowerCase().split(' ').map(word => this.getWordIndex(word));
    return tf.tensor2d([sequence], [1, sequence.length]);
  }

  private getWordIndex(word: string): number {
    // Implementación simplificada, necesita mejoras
    const vocabulary = ['the', 'lord', 'said', 'to', 'moses', /* ... */];
    return vocabulary.indexOf(word) + 1; // 0 reservado para palabras desconocidas
  }

  private decodePrediction(prediction: tf.Tensor): string[] {
    const morphTags = ['NOUN', 'VERB', 'ADJ', 'ADV', /* ... */];
    return Array.from(prediction.argMax(1).dataSync()).map(index => morphTags[index]);
  }

  private getClassName(index: number): string {
    const classes = ['Narrative', 'Poetry', 'Prophecy', 'Epistle', 'Apocalyptic'];
    return classes[index] || 'Unknown';
  }
}

export const tensorflowService = new TensorflowService();

