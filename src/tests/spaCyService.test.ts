import { spaCyService } from '../services/spaCyService';

describe('SpaCyService', () => {
  it('debería realizar análisis léxico', async () => {
    const text = 'Jesus wept.';
    const result = await spaCyService.getLexicalAnalysis(text, 'en');
    expect(result).toEqual(['Jesus', 'weep', '.']);
  });

  it('debería realizar análisis morfológico', async () => {
    const text = 'Jesus wept.';
    const result = await spaCyService.getMorphologicalAnalysis(text, 'en');
    expect(result).toEqual(['PROPN', 'VERB', 'PUNCT']);
  });

  it('debería extraer entidades nombradas', async () => {
    const text = 'Jesus wept in Jerusalem.';
    const result = await spaCyService.getNamedEntities(text, 'en');
    expect(result).toEqual([['Jesus', 'PERSON'], ['Jerusalem', 'GPE']]);
  });

  it('debería analizar texto en griego', async () => {
    const text = 'Ἐν ἀρχῇ ἦν ὁ λόγος';
    const result = await spaCyService.analyze(text, 'grc');
    expect(result.tokens).toEqual(['Ἐν', 'ἀρχῇ', 'ἦν', 'ὁ', 'λόγος']);
    expect(result.lemmas).toHaveLength(5);
    expect(result.pos).toHaveLength(5);
  });

  it('debería analizar texto en hebreo', async () => {
    const text = 'בְּרֵאשִׁית בָּרָא אֱלֹהִים';
    const result = await spaCyService.analyze(text, 'he');
    expect(result.tokens).toEqual(['בְּרֵאשִׁית', 'בָּרָא', 'אֱלֹהִים']);
    expect(result.lemmas).toHaveLength(3);
    expect(result.pos).toHaveLength(3);
  });
});

