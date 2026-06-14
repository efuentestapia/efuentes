import { tensorflowService } from '../src/ai/tensorflowService';
import * as tf from '@tensorflow/tfjs';

jest.mock('@tensorflow/tfjs');

describe('tensorflowService', () => {
  const mockModelPath = '/path/to/model.json';
  const mockInput = tf.tensor([1, 2, 3, 4]);
  const mockOutput = tf.tensor([5, 6, 7, 8]);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('loadModel loads and optimizes the model', async () => {
    const mockModel = {
      predict: jest.fn().mockReturnValue(mockOutput),
    };
    (tf.loadLayersModel as jest.Mock).mockResolvedValue(mockModel);
    (tf.quantization.quantizeModel as jest.Mock).mockResolvedValue(mockModel);
    (tf.sparsity.pruneModel as jest.Mock).mockResolvedValue(mockModel);

    await tensorflowService.loadModel(mockModelPath);
    expect(tf.loadLayersModel).toHaveBeenCalledWith(mockModelPath);
    expect(tf.quantization.quantizeModel).toHaveBeenCalled();
    expect(tf.sparsity.pruneModel).toHaveBeenCalled();
  });

  test('predict returns correct output', async () => {
    const mockModel = {
      predict: jest.fn().mockReturnValue(mockOutput),
    };
    (tensorflowService as any).model = mockModel;

    const result = await tensorflowService.predict(mockInput);
    expect(result).toBe(mockOutput);
    expect(mockModel.predict).toHaveBeenCalledWith(mockInput);
  });

  test('analyzeMorphology returns correct tags', async () => {
    const mockText = "Jesus wept.";
    const mockTags = ['PROPN', 'VERB', 'PUNCT'];
    const mockModel = {
      predict: jest.fn().mockReturnValue(tf.tensor([[0, 1, 2]])),
    };
    (tensorflowService as any).morphologicalModel = mockModel;
    (tensorflowService as any).textToTensor = jest.fn().mockReturnValue(mockInput);
    (tensorflowService as any).decodePrediction = jest.fn().mockReturnValue(mockTags);

    const result = await tensorflowService.analyzeMorphology(mockText);
    expect(result).toEqual(mockTags);
    expect(mockModel.predict).toHaveBeenCalledWith(mockInput);
  });
});

