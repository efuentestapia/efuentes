const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Iniciando limpieza del proyecto...');

// Eliminar carpetas de compilación
const foldersToDelete = ['.next', 'dist', '.cache'];
foldersToDelete.forEach(folder => {
  const folderPath = path.join(__dirname, '..', folder);
  if (fs.existsSync(folderPath)) {
    console.log(`Eliminando carpeta: ${folder}`);
    fs.rmSync(folderPath, { recursive: true, force: true });
  }
});

// Eliminar archivos de log
console.log('Eliminando archivos de log...');
execSync('find . -name "*.log" -type f -delete', { stdio: 'inherit' });

// Eliminar archivo .tsbuildinfo
const tsBuildInfoPath = path.join(__dirname, '..', '.tsbuildinfo');
if (fs.existsSync(tsBuildInfoPath)) {
  console.log('Eliminando .tsbuildinfo');
  fs.unlinkSync(tsBuildInfoPath);
}

console.log('Limpieza completada.');

