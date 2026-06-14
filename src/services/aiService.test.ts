import { aiService } from './aiService';

jest.mock('@tensorflow/tfjs', () => ({
  loadLayersModel: jest.fn().mockResolvedValue({
    predict: jest.fn().mockReturnValue({
      array: jest.fn().mockResolvedValue([[0.5, 0.5]]),
    }),
  }),
}));

describe('AIService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('performs lexical analysis', async () => {
    const result = await aiService.performLexicalAnalysis('Test text');
    expect(result).toEqual([[0.5, 0.5]]);
  });

  it('performs sentiment analysis', async () => {
    const result = await aiService.performSentimentAnalysis('Test text');
    expect(result).toEqual([[0.5, 0.5]]);
  });
});

