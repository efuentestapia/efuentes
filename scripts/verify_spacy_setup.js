const { execSync } = require('child_process');
const path = require('path');

const pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');

try {
  // Verificar la instalación de Python y spaCy
  const pythonVersion = execSync(`"${pythonPath}" -c "import sys; print(sys.version)"`, { encoding: 'utf8' });
  console.log('Versión de Python:', pythonVersion.trim());

  const spaCyVersion = execSync(`"${pythonPath}" -c "import spacy; print(spacy.__version__)"`, { encoding: 'utf8' });
  console.log('Versión de spaCy:', spaCyVersion.trim());

  // Verificar los modelos instalados
  const installedModels = execSync(`"${pythonPath}" -m spacy info`, { encoding: 'utf8' });
  console.log('Modelos instalados:', installedModels);

  console.log('spaCy está correctamente configurado e integrado con el proyecto.');
} catch (error) {
  console.error('Error al validar la configuración de spaCy:', error.message);
}

