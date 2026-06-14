import { tensorflowService } from '../services/tensorflowService';
import * as tf from '@tensorflow/tfjs';

describe('TensorflowService', () => {
  const testTexts = [
    "In the beginning God created the heavens and the earth.",
    "The Lord is my shepherd, I shall not want.",
    "For God so loved the world that he gave his one and only Son.",
    "And the Word became flesh and dwelt among us.",
    "I am the Alpha and the Omega, the First and the Last, the Beginning and the End."
  ];

  beforeAll(async () => {
    await tensorflowService['initializeModels']();
  });

  test('analyzeMorphology devuelve resultados consistentes', async () => {
    for (const text of testTexts) {
      const result = await tensorflowService.analyzeMorphology(text);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(tag => typeof tag === 'string')).toBe(true);
    }
  });

  test('classifyText devuelve resultados consistentes', async () => {
    for (const text of testTexts) {
      const result = await tensorflowService.classifyText(text);
      expect(typeof result).toBe('string');
      expect(result).not.toBe('Desconocido');
    }
  });

  test('rendimiento de analyzeMorphology', async () => {
    const startTime = performance.now();
    for (const text of testTexts) {
      await tensorflowService.analyzeMorphology(text);
    }
    const endTime = performance.now();
    const averageTime = (endTime - startTime) / testTexts.length;
    console.log(`Tiempo promedio de analyzeMorphology: ${averageTime.toFixed(2)}ms`);
    expect(averageTime).toBeLessThan(100);
  });

  test('rendimiento de classifyText', async () => {
    const startTime = performance.now();
    for (const text of testTexts) {
      await tensorflowService.classifyText(text);
    }
    const endTime = performance.now();
    const averageTime = (endTime - startTime) / testTexts.length;
    console.log(`Tiempo promedio de classifyText: ${averageTime.toFixed(2)}ms`);
    expect(averageTime).toBeLessThan(50);
  });

  test('uso de memoria', async () => {
    const initialMemory = tf.memory().numBytes;
    for (const text of testTexts) {
      await tensorflowService.analyzeMorphology(text);
      await tensorflowService.classifyText(text);
    }
    const finalMemory = tf.memory().numBytes;
    const memoryDiff = finalMemory - initialMemory;
    console.log(`Uso de memoria adicional: ${memoryDiff} bytes`);
    expect(memoryDiff).toBeLessThan(1000000);
  });
});

