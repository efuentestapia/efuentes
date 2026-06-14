import { generateBiblicalCommentary, analyzeSentimentBiblical, findRelatedVerses, generateStudyQuestions } from '../lib/aiAnalysis';
import { huggingFaceService } from '../services/huggingFaceService';

jest.mock('../services/huggingFaceService');

describe('AI Analysis Functions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('generateBiblicalCommentary should return a commentary', async () => {
    const mockCommentary = 'This verse speaks about love and compassion.';
    (huggingFaceService.generateText as jest.Mock).mockResolvedValue(mockCommentary);

    const result = await generateBiblicalCommentary('John 3:16');
    expect(result).toBe(mockCommentary);
    expect(huggingFaceService.generateText).toHaveBeenCalledWith(expect.stringContaining('John 3:16'), 200);
  });

  test('analyzeSentimentBiblical should return a sentiment', async () => {
    const mockEmbeddings = [0.1, 0.2, 0.3];
    const mockSentiment = 'Positive';
    (huggingFaceService.getEmbeddings as jest.Mock).mockResolvedValue(mockEmbeddings);
    (huggingFaceService.generateText as jest.Mock).mockResolvedValue(mockSentiment);

    const result = await analyzeSentimentBiblical('God is love');
    expect(result).toBe(mockSentiment);
    expect(huggingFaceService.getEmbeddings).toHaveBeenCalledWith('God is love');
  });

  test('findRelatedVerses should return an array of verses', async () => {
    const mockRelatedVerses = ['John 3:16', 'Romans 5:8', '1 John 4:19'];
    (huggingFaceService.generateText as jest.Mock).mockResolvedValue(mockRelatedVerses.join('\n'));

    const result = await findRelatedVerses('For God so loved the world');
    expect(result).toEqual(mockRelatedVerses);
    expect(huggingFaceService.generateText).toHaveBeenCalledWith(expect.stringContaining('For God so loved the world'), 150);
  });

  test('generateStudyQuestions should return an array of questions', async () => {
    const mockQuestions = ['What does this passage teach about God?', 'How can we apply this in our lives?', 'What is the main theme of this passage?'];
    (huggingFaceService.generateText as jest.Mock).mockResolvedValue(mockQuestions.join('\n'));

    const result = await generateStudyQuestions('In the beginning, God created the heavens and the earth.');
    expect(result).toEqual(mockQuestions);
    expect(huggingFaceService.generateText).toHaveBeenCalledWith(expect.stringContaining('In the beginning, God created the heavens and the earth.'), 200);
  });
});

