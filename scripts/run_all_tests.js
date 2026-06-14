const { execSync } = require('child_process');

function runAllTests() {
  console.log('Ejecutando todas las pruebas...');

  try {
    execSync('npm test', { stdio: 'inherit' });
    console.log('Todas las pruebas se ejecutaron correctamente.');
  } catch (error) {
    console.error('Error al ejecutar las pruebas:', error.message);
  }
}

runAllTests();

