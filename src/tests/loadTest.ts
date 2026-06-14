import { performance } from 'perf_hooks';
import { aiService } from '../services/aiService';
import { databaseService } from '../services/databaseService';
import { chartService } from '../services/chartService';
import { logService } from '../services/logService';

async function runLoadTest() {
  logService.info('Starting load test');

  // Test 1: Ejecución de análisis exegéticos complejos
  logService.info('Test 1: Complex exegetical analysis');
  const exegeticalAnalysisStart = performance.now();
  for (let i = 0; i < 100; i++) {
    await aiService.performLexicalAnalysis('En el principio creó Dios los cielos y la tierra. Y la tierra estaba desordenada y vacía, y las tinieblas estaban sobre la faz del abismo, y el Espíritu de Dios se movía sobre la faz de las aguas.');
  }
  const exegeticalAnalysisEnd = performance.now();
  logService.info(`Exegetical analysis completed in ${exegeticalAnalysisEnd - exegeticalAnalysisStart} ms`);

  // Test 2: Consultas simultáneas en la base de datos SQLite
  logService.info('Test 2: Simultaneous SQLite queries');
  const dbQueriesStart = performance.now();
  const promises = [];
  for (let i = 0; i < 1000; i++) {
    promises.push(databaseService.query('SELECT * FROM bible_verses WHERE book = ? AND chapter = ? AND verse = ?', ['Genesis', 1, 1]));
  }
  await Promise.all(promises);
  const dbQueriesEnd = performance.now();
  logService.info(`Database queries completed in ${dbQueriesEnd - dbQueriesStart} ms`);

  // Test 3: Generación de múltiples gráficos y procesamiento de datos grandes con IA
  logService.info('Test 3: Multiple chart generation and large data processing with AI');
  const chartAndAIStart = performance.now();
  const largeText = 'Lorem ipsum '.repeat(10000); // Simular un texto largo
  for (let i = 0; i < 10; i++) {
    await Promise.all([
      chartService.createWordFrequencyChart(largeText),
      chartService.createSentimentAnalysisChart(largeText),
      aiService.performSentimentAnalysis(largeText)
    ]);
  }
  const chartAndAIEnd = performance.now();
  logService.info(`Chart generation and AI processing completed in ${chartAndAIEnd - chartAndAIStart} ms`);

  logService.info('Load test completed');
}

export { runLoadTest };

