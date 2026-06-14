import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import { loadModelFromIndexedDB, saveModelToIndexedDB } from '../utils/indexedDBUtils';

class OfflineTensorflowService {
  private morphologicalModel: tf.GraphModel | null = null;
  private classificationModel: tf.GraphModel | null = null;

  constructor() {
    this.initializeModels();
  }

  private async initializeModels() {
    try {
      this.morphologicalModel = await this.loadModel('morphological_model');
      this.classificationModel = await this.loadModel('classification_model');
      console.log('Offline TensorFlow.js models initialized successfully');
    } catch (error) {
      console.error('Error initializing offline TensorFlow.js models:', error);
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
    if (!this.morphologicalModel) {
      throw new Error('Offline morphological model not loaded');
    }

    const inputTensor = tf.tensor2d([this.textToSequence(text)]);
    const prediction = this.morphologicalModel.predict(inputTensor) as tf.Tensor;
    const morphologicalTags = this.decodePrediction(prediction);

    inputTensor.dispose();
    prediction.dispose();

    return morphologicalTags;
  }

  async classifyText(text: string): Promise<string> {
    if (!this.classificationModel) {
      throw new Error('Offline classification model not loaded');
    }

    const inputTensor = tf.tensor2d([this.textToSequence(text)]);
    const prediction = this.classificationModel.predict(inputTensor) as tf.Tensor;
    const classIndex = (await prediction.argMax(1).data())[0];
    const className = this.getClassName(classIndex);

    inputTensor.dispose();
    prediction.dispose();

    return className;
  }

  // ... (otros métodos permanecen iguales)
}

export const offlineTensorflowService = new OfflineTensorflowService();

