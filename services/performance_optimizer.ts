import * as tf from '@tensorflow/tfjs';
import { offlineModelManager } from './offline_model_manager';

class PerformanceOptimizer {
  private batchSize: number = 32;

  async optimizeModel(modelName: string): Promise<tf.GraphModel> {
    const model = await offlineModelManager.loadModel(modelName) as tf.GraphModel;
    
    // Aplicar cuantización al modelo
    const quantizedModel = await tf.quantization.quantizeModel(model, {
      quantizeWeights: true,
      quantizeActivations: true,
      quantizeBias: true,
      quantizeOutputs: true
    });

    await offlineModelManager.saveModel(`${modelName}_quantized`, quantizedModel);
    return quantizedModel;
  }

  async batchProcess<T, R>(items: T[], processFunction: (item: T) => Promise<R>): Promise<R[]> {
    const results: R[] = [];
    for (let i = 0; i < items.length; i += this.batchSize) {
      const batch = items.slice(i, i + this.batchSize);
      const batchResults = await Promise.all(batch.map(processFunction));
      results.push(...batchResults);
    }
    return results;
  }

  setEnvironmentVariables() {
    tf.env().set('WEBGL_CPU_FORWARD', true);
    tf.env().set('WEBGL_PACK', false);
  }
}

export const performanceOptimizer = new PerformanceOptimizer();

