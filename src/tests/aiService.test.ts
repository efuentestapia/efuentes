import { aiService } from '../services/aiService';

describe('AI Service', () => {
  beforeAll(async () => {
    await aiService.initialize();
  });

  test('should analyze sentiment correctly in English', async () => {
    const result = await aiService.analyzeSentiment('God is love', 'en');
    expect(result).toBe(4); // Very Positive
  });

  test('should analyze sentiment correctly in Spanish', async () => {
    const result = await aiService.analyzeSentiment('Dios es amor', 'es');
    expect(result).toBe(4); // Very Positive
  });

  test('should handle unknown words', async () => {
    const result = await aiService.analyzeSentiment('xyzabc', 'en');
    expect(result).toBe(2); // Neutral (default for unknown words)
  });

  test('should load different model sizes based on device', async () => {
    // Simular un dispositivo móvil
    Object.defineProperty(navigator, 'userAgent', {
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
      configurable: true
    });

    await aiService.initialize();
    await aiService.loadModel('en');

    expect(aiService['modelSize']).toBe('small');

    // Restaurar el user agent original
    delete navigator.userAgent;
  });
});

