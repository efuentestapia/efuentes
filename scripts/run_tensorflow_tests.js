const { execSync } = require('child_process');
const fs = require('fs');

try {
  console.log('Ejecutando pruebas de TensorFlow.js...');
  
  // Ejecutar pruebas antes de la optimización
  console.log('Ejecutando pruebas antes de la optimización...');
  const beforeOptimizationResult = execSync('npm test src/tests/tensorflowService.test.ts', { encoding: 'utf8' });
  
  // Aplicar optimización
  console.log('Aplicando optimización...');
  execSync('node src/services/tensorflowService.ts', { encoding: 'utf8' });
  
  // Ejecutar pruebas después de la optimización
  console.log('Ejecutando pruebas después de la optimización...');
  const afterOptimizationResult = execSync('npm test src/tests/tensorflowService.test.ts', { encoding: 'utf8' });
  
  // Extraer métricas de rendimiento
  const extractMetrics = (result) => {
    const morphologyTimeMatch = result.match(/Tiempo promedio de analyzeMorphology: ([\d.]+)ms/);
    const classifyTimeMatch = result.match(/Tiempo promedio de classifyText: ([\d.]+)ms/);
    const memoryUsageMatch = result.match(/Uso de memoria adicional: (\d+) bytes/);

    return {
      morphologyTime: morphologyTimeMatch ? parseFloat(morphologyTimeMatch[1]) : 'N/A',
      classifyTime: classifyTimeMatch ? parseFloat(classifyTimeMatch[1]) : 'N/A',
      memoryUsage: memoryUsageMatch ? parseInt(memoryUsageMatch[1]) : 'N/A'
    };
  };

  const beforeMetrics = extractMetrics(beforeOptimizationResult);
  const afterMetrics = extractMetrics(afterOptimizationResult);

  // Generar informe
  const report = `
Informe de Rendimiento de TensorFlow.js

Métricas antes de la optimización:
1. Tiempo promedio de análisis morfológico: ${beforeMetrics.morphologyTime}ms
2. Tiempo promedio de clasificación de texto: ${beforeMetrics.classifyTime}ms
3. Uso de memoria adicional: ${beforeMetrics.memoryUsage} bytes

Métricas después de la optimización:
1. Tiempo promedio de análisis morfológico: ${afterMetrics.morphologyTime}ms
2. Tiempo promedio de clasificación de texto: ${afterMetrics.classifyTime}ms
3. Uso de memoria adicional: ${afterMetrics.memoryUsage} bytes

Mejoras:
1. Análisis morfológico: ${((beforeMetrics.morphologyTime - afterMetrics.morphologyTime) / beforeMetrics.morphologyTime * 100).toFixed(2)}% más rápido
2. Clasificación de texto: ${((beforeMetrics.classifyTime - afterMetrics.classifyTime) / beforeMetrics.classifyTime * 100).toFixed(2)}% más rápido
3. Uso de memoria: ${((beforeMetrics.memoryUsage - afterMetrics.memoryUsage) / beforeMetrics.memoryUsage * 100).toFixed(2)}% menos memoria utilizada

Notas:
- Se aplicaron técnicas de cuantización y poda para reducir el tamaño de los modelos y mejorar el rendimiento.
- Las pruebas se realizaron en un conjunto de textos bíblicos de muestra.
- Los resultados pueden variar dependiendo del hardware y el entorno de ejecución.

Próximos pasos:
1. Realizar pruebas en dispositivos con recursos limitados para validar el rendimiento.
2. Comparar la precisión de los modelos optimizados con los modelos originales utilizando un conjunto de datos de prueba más amplio.
3. Ajustar los parámetros de cuantización y poda según sea necesario para equilibrar rendimiento y precisión.
  `;

  fs.writeFileSync('tensorflow_performance_report.txt', report);
  console.log('Informe de rendimiento generado: tensorflow_performance_report.txt');
} catch (error) {
  console.error('Error al ejecutar las pruebas:', error.message);
  console.error(error.stdout);
}

