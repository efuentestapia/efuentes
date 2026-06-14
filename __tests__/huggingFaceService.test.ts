import { huggingFaceService } from '../src/ai/huggingFaceService';
import { HfInference } from '@huggingface/inference';

jest.mock('@huggingface/inference');

describe('huggingFaceService', () => {
  const mockText = "In the beginning God created the heavens and the earth.";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('generateText should return generated text', async () => {
    const mockGeneratedText = "And God said, 'Let there be light,' and there was light.";
    (HfInference.prototype.textGeneration as jest.Mock).mockResolvedValue({ generated_text: mockGeneratedText });

    const result = await huggingFaceService.generateText(mockText);
    expect(result).toBe(mockGeneratedText);
    expect(HfInference.prototype.textGeneration).toHaveBeenCalledWith(expect.objectContaining({
      inputs: mockText,
    }));
  });

  test('getEmbeddings should return embeddings', async () => {
    const mockEmbeddings = [0.1, 0.2, 0.3, 0.4, 0.5];
    (HfInference.prototype.featureExtraction as jest.Mock).mockResolvedValue(mockEmbeddings);

    const result = await huggingFaceService.getEmbeddings(mockText);
    expect(result).toEqual(mockEmbeddings);
    expect(HfInference.prototype.featureExtraction).toHaveBeenCalledWith(expect.objectContaining({
      inputs: mockText,
    }));
  });
});

