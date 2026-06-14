import { spaCyService } from '../src/ai/spaCyService';

jest.mock('python-shell');

describe('spaCyService', () => {
  const mockText = "Jesus wept.";
  const mockLanguage = 'en';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('analyze should return correct analysis', async () => {
    const mockResult = {
      tokens: ['Jesus', 'wept', '.'],
      lemmas: ['Jesus', 'weep', '.'],
      pos: ['PROPN', 'VERB', 'PUNCT'],
      entities: [['Jesus', 'PERSON']]
    };

    (spaCyService as any).runPythonScript = jest.fn().mockResolvedValue(mockResult);

    const result = await spaCyService.analyze(mockText, mockLanguage);
    expect(result).toEqual(mockResult);
    expect((spaCyService as any).runPythonScript).toHaveBeenCalledWith('analyze_text.py', [mockText, mockLanguage]);
  });

  test('getLexicalAnalysis should return correct lemmas', async () => {
    const mockResult = {
      lemmas: ['Jesus', 'weep', '.']
    };

    (spaCyService as any).runPythonScript = jest.fn().mockResolvedValue(mockResult);

    const result = await spaCyService.getLexicalAnalysis(mockText, mockLanguage);
    expect(result).toEqual(mockResult.lemmas);
  });

  test('getNamedEntities should return correct entities', async () => {
    const mockResult = {
      entities: [['Jesus', 'PERSON']]
    };

    (spaCyService as any).runPythonScript = jest.fn().mockResolvedValue(mockResult);

    const result = await spaCyService.getNamedEntities(mockText, mockLanguage);
    expect(result).toEqual(mockResult.entities);
  });
});

