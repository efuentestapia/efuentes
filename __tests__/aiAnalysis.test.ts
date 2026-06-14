import { performLexicalAnalysis, performMorphologicalAnalysis, performSyntacticAnalysis, extractNamedEntities } from '../src/lib/aiAnalysis';
import { spaCyService } from '../src/services/spaCyService';

jest.mock('../src/services/spaCyService');

describe('AI Analysis Functions', () => {
  const mockText = "Jesus wept.";
  const mockLanguage = 'en';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('performLexicalAnalysis calls spaCyService.getLexicalAnalysis', async () => {
    const mockResult = [{ text: 'Jesus', lemma: 'Jesus', pos: 'PROPN' }, { text: 'wept', lemma: 'weep', pos: 'VERB' }];
    (spaCyService.getLexicalAnalysis as jest.Mock).mockResolvedValue(mockResult);

    const result = await performLexicalAnalysis(mockText, mockLanguage);
    expect(spaCyService.getLexicalAnalysis).toHaveBeenCalledWith(mockText, mockLanguage);
    expect(result).toEqual(mockResult);
  });

  test('performMorphologicalAnalysis calls spaCyService.getMorphologicalAnalysis', async () => {
    const mockResult = [{ text: 'Jesus', morphology: 'Noun|Sing' }, { text: 'wept', morphology: 'Verb|Past' }];
    (spaCyService.getMorphologicalAnalysis as jest.Mock).mockResolvedValue(mockResult);

    const result = await performMorphologicalAnalysis(mockText, mockLanguage);
    expect(spaCyService.getMorphologicalAnalysis).toHaveBeenCalledWith(mockText, mockLanguage);
    expect(result).toEqual(mockResult);
  });

  test('performSyntacticAnalysis calls spaCyService.getSyntacticAnalysis', async () => {
    const mockResult = [{ text: 'Jesus', dependency: 'nsubj', head: 'wept' }, { text: 'wept', dependency: 'ROOT', head: 'wept' }];
    (spaCyService.getSyntacticAnalysis as jest.Mock).mockResolvedValue(mockResult);

    const result = await performSyntacticAnalysis(mockText, mockLanguage);
    expect(spaCyService.getSyntacticAnalysis).toHaveBeenCalledWith(mockText, mockLanguage);
    expect(result).toEqual(mockResult);
  });

  test('extractNamedEntities calls spaCyService.getNamedEntities', async () => {
    const mockResult = [{ text: 'Jesus', label: 'PERSON' }];
    (spaCyService.getNamedEntities as jest.Mock).mockResolvedValue(mockResult);

    const result = await extractNamedEntities(mockText, mockLanguage);
    expect(spaCyService.getNamedEntities).toHaveBeenCalledWith(mockText, mockLanguage);
    expect(result).toEqual(mockResult);
  });
});

