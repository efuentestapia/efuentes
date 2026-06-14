import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';

class OptimizedTensorflowService {
  private morphologicalModel: tf.GraphModel | null = null;
  private classificationModel: tf.GraphModel | null = null;

  constructor() {
    this.loadOptimizedModels();
  }

  private async loadOptimizedModels() {
    try {
      this.morphologicalModel = await tf.loadGraphModel('/models/morphological_model_quantized/model.json');
      this.classificationModel = await tf.loadGraphModel('/models/classification_model_quantized/model.json');
      console.log('Optimized TensorFlow.js models loaded successfully');
    } catch (error) {
      console.error('Error loading optimized TensorFlow.js models:', error);
    }
  }

  async analyzeMorphology(text: string): Promise<string[]> {
    if (!this.morphologicalModel) {
      throw new Error('Optimized morphological model not loaded');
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
      throw new Error('Optimized classification model not loaded');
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

export const optimizedTensorflowService = new OptimizedTensorflowService();

