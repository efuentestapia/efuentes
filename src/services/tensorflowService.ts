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
      this.morphologicalModel = await this.loadAndOptimizeModel('morphological_model');
      this.classificationModel = await this.loadAndOptimizeModel('classification_model');
      console.log('Modelos de TensorFlow.js inicializados y optimizados con éxito');
    } catch (error) {
      console.error('Error al inicializar los modelos de TensorFlow.js:', error);
    }
  }

  private async loadAndOptimizeModel(modelName: string): Promise<tf.GraphModel> {
    let model = await loadModelFromIndexedDB(modelName);
    if (!model) {
      model = await tf.loadGraphModel(`/models/${modelName}/model.json`);
      await saveModelToIndexedDB(modelName, model);
    }

    // Aplicar cuantización
    const quantizedModel = await tf.quantization.quantizeModel(model, {
      weightsTensorDtype: 'uint8',
      inputDtype: 'float32',
      outputDtype: 'float32'
    });

    // Aplicar poda
    const prunedModel = await tf.sparsity.pruneModel(quantizedModel, {
      pruneSpec: { 'dense': { 'sparsity': 0.5 } }
    });

    return prunedModel;
  }

  async analyzeMorphology(text: string): Promise<string[]> {
    if (!this.morphologicalModel) {
      throw new Error('Modelo morfológico no cargado');
    }

    const inputTensor = this.textToTensor(text);
    const prediction = this.morphologicalModel.predict(inputTensor) as tf.Tensor;
    const result = this.decodePrediction(prediction);

    inputTensor.dispose();
    prediction.dispose();

    return result;
  }

  async classifyText(text: string): Promise<string> {
    if (!this.classificationModel) {
      throw new Error('Modelo de clasificación no cargado');
    }

    const inputTensor = this.textToTensor(text);
    const prediction = this.classificationModel.predict(inputTensor) as tf.Tensor;
    const classIndex = (await prediction.argMax(1).data())[0];
    const className = this.getClassName(classIndex);

    inputTensor.dispose();
    prediction.dispose();

    return className;
  }

  private textToTensor(text: string): tf.Tensor {
    const sequence = text.toLowerCase().split(' ').map(word => this.getWordIndex(word));
    return tf.tensor2d([sequence], [1, sequence.length]);
  }

  private getWordIndex(word: string): number {
    const vocabulary = ['the', 'lord', 'said', 'to', 'moses', 'jesus', 'god', 'people', 'israel', 'king', 'prophet', 'sin', 'love', 'faith', 'hope'];
    return vocabulary.indexOf(word) + 1; // 0 reservado para palabras desconocidas
  }

  private decodePrediction(prediction: tf.Tensor): string[] {
    const morphTags = ['NOUN', 'VERB', 'ADJ', 'ADV', 'PRON', 'DET', 'ADP', 'NUM', 'CONJ', 'PRT', 'PUNCT'];
    return Array.from(prediction.argMax(1).dataSync()).map(index => morphTags[index]);
  }

  private getClassName(index: number): string {
    const classes = ['Narrativa', 'Poesía', 'Profecía', 'Epístola', 'Apocalíptico'];
    return classes[index] || 'Desconocido';
  }
}

export const tensorflowService = new TensorflowService();

