const { execSync } = require('child_process');

try {
  console.log('Ejecutando pruebas de spaCyService...');
  const testResult = execSync('npm test src/tests/spaCyService.test.ts', { encoding: 'utf8' });
  console.log(testResult);
} catch (error) {
  console.error('Error al ejecutar las pruebas:', error.message);
  console.error(error.stdout);
}

