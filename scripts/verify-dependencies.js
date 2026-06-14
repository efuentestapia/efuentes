const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Verificando dependencias del proyecto...');

// Leer package.json
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

// Obtener todas las dependencias
const allDependencies = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies
};

// Verificar cada dependencia
Object.entries(allDependencies).forEach(([dep, version]) => {
  try {
    require.resolve(dep);
    console.log(`✅ ${dep}@${version} está instalado y es accesible.`);
  } catch (err) {
    console.error(`❌ ${dep}@${version} no está instalado o no es accesible.`);
  }
});

// Ejecutar npm audit
console.log('\nEjecutando npm audit...');
try {
  const auditResult = execSync('npm audit', { encoding: 'utf8' });
  console.log(auditResult);
} catch (error) {
  console.error('Error al ejecutar npm audit:', error.stdout.toString());
}

console.log('Verificación de dependencias completada.');

// Compilar el proyecto
console.log('\nCompilando el proyecto...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Compilación exitosa.');
} catch (error) {
  console.error('❌ Error en la compilación:', error.message);
}

