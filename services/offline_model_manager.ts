import * as tf from '@tensorflow/tfjs';
import { loadModelFromIndexedDB, saveModelToIndexedDB } from '../utils/indexedDBUtils';

class OfflineModelManager {
  private models: { [key: string]: tf.LayersModel | tf.GraphModel } = {};

  async loadModel(modelName: string): Promise<tf.LayersModel | tf.GraphModel> {
    if (this.models[modelName]) {
      return this.models[modelName];
    }

    let model = await loadModelFromIndexedDB(modelName);
    if (!model) {
      // Si el modelo no está en IndexedDB, cárgalo desde los archivos locales
      model = await tf.loadLayersModel(`file://./models/${modelName}/model.json`);
      await saveModelToIndexedDB(modelName, model);
    }

    this.models[modelName] = model;
    return model;
  }

  async saveModel(modelName: string, model: tf.LayersModel | tf.GraphModel): Promise<void> {
    await saveModelToIndexedDB(modelName, model);
    this.models[modelName] = model;
  }

  async updateModelIfNeeded(modelName: string): Promise<void> {
    if (navigator.onLine) {
      // Verificar si hay una nueva versión del modelo disponible
      const currentVersion = await this.getModelVersion(modelName);
      const latestVersion = await this.fetchLatestModelVersion(modelName);

      if (latestVersion > currentVersion) {
        // Descargar y guardar el nuevo modelo
        const newModel = await tf.loadLayersModel(`https://api.example.com/models/${modelName}/latest`);
        await this.saveModel(modelName, newModel);
      }
    }
  }

  private async getModelVersion(modelName: string): Promise<number> {
    // Implementar lógica para obtener la versión actual del modelo
    return 1; // Placeholder
  }

  private async fetchLatestModelVersion(modelName: string): Promise<number> {
    // Implementar lógica para obtener la última versión disponible del modelo
    return 2; // Placeholder
  }
}

export const offlineModelManager = new OfflineModelManager();

