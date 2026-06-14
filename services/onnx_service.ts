import * as ort from 'onnxruntime-web';
import path from 'path';

class OnnxService {
  private models: { [key: string]: ort.InferenceSession } = {};

  async loadModel(modelName: string): Promise<ort.InferenceSession> {
    if (this.models[modelName]) {
      return this.models[modelName];
    }

    const modelPath = path.join(process.cwd(), 'src', 'models', `${modelName}.onnx`);
    const session = await ort.InferenceSession.create(modelPath);
    this.models[modelName] = session;
    return session;
  }

  async runInference(modelName: string, inputData: ort.TypedTensor<ort.TypedArray>): Promise<ort.Tensor> {
    const session = await this.loadModel(modelName);
    const results = await session.run({ input: inputData });
    return results.output;
  }
}

export const onnxService = new OnnxService();

