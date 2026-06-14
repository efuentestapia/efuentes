const { execSync } = require('child_process');

function runSecurityAudit() {
  console.log('Ejecutando auditoría de seguridad...');

  try {
    const auditResult = execSync('npm audit', { encoding: 'utf8' });
    console.log('Resultado de la auditoría de seguridad:');
    console.log(auditResult);
  } catch (error) {
    console.error('Se encontraron vulnerabilidades:', error.message);
    console.log('Resultado detallado:');
    console.log(error.stdout);
  }
}

runSecurityAudit();

