const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const pythonEnvPath = path.join(process.cwd(), 'python_env');

function setupPythonEnv() {
console.log('Setting up Python environment...');

// Crear entorno virtual
if (!fs.existsSync(pythonEnvPath)) {
  console.log('Creating virtual environment...');
  execSync(`python -m venv ${pythonEnvPath}`);
}

// Activar entorno virtual e instalar dependencias
const activateCmd = process.platform === 'win32' ? 'activate.bat' : 'source bin/activate';
const pipCmd = `${path.join(pythonEnvPath, 'Scripts', 'pip')} install spacy==3.5.3`;
const spacyCmd = `${path.join(pythonEnvPath, 'Scripts', 'python')} -m spacy download en_core_web_sm grc_core_news_sm he_core_news_sm`;

console.log('Installing dependencies...');
execSync(`${activateCmd} && ${pipCmd} && ${spacyCmd}`, { stdio: 'inherit', shell: true });

// Copiar archivos Python a src/ai
const srcAiPath = path.join(process.cwd(), 'src', 'ai');
if (!fs.existsSync(srcAiPath)) {
  fs.mkdirSync(srcAiPath, { recursive: true });
}

const pythonFiles = ['nlp_service.py', 'transformers_service.py', 'enhanced_nlp_service.py', 'optimized_transformers_service.py'];
pythonFiles.forEach(file => {
  fs.copyFileSync(path.join(process.cwd(), 'services', file), path.join(srcAiPath, file));
});

console.log('Python environment setup complete.');
}

setupPythonEnv();

