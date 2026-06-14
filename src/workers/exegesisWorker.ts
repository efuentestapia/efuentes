import * as tf from '@tensorflow/tfjs';

let model: tf.LayersModel | null = null;

async function loadModel() {
  if (!model) {
    model = await tf.loadLayersModel('indexeddb://exegesis-model');
  }
}

self.onmessage = async (event) => {
  const { action, text } = event.data;

  switch (action) {
    case 'analyze':
      await loadModel();
      const inputTensor = tf.tensor([text.split(' ').map((word: string) => word.length)]);
      const outputTensor = model!.predict(inputTensor) as tf.Tensor;
      const result = await outputTensor.array();
      self.postMessage({ action: 'analyzeResult', result });
      break;
    default:
      self.postMessage({ error: 'Unknown action' });
  }
};

