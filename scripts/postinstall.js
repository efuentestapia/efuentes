const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Ejecutando script de postinstalación...');

// Verificar si estamos en Windows
const isWindows = process.platform === 'win32';

if (isWindows) {
  console.log('Detectado entorno Windows. Realizando configuraciones específicas...');

  // Configurar Python para Windows
  try {
    execSync('python -m pip install --upgrade pip');
    execSync('pip install spacy');
    execSync('python -m spacy download en_core_web_sm');
    execSync('python -m spacy download grc_core_news_sm');
    execSync('python -m spacy download he_core_news_sm');
    console.log('Configuración de Python completada.');
  } catch (error) {
    console.error('Error al configurar Python:', error);
  }

  // Configurar SQLite para Windows
  try {
    const sqliteBinaryPath = path.join(__dirname, '..', 'node_modules', 'sqlite3', 'lib', 'binding', 'napi-v6-win32-x64');
    if (!fs.existsSync(sqliteBinaryPath)) {
      fs.mkdirSync(sqliteBinaryPath, { recursive: true });
    }
    execSync('npm rebuild sqlite3 --build-from-source');
    console.log('Configuración de SQLite completada.');
  } catch (error) {
    console.error('Error al configurar SQLite:', error);
  }
}

console.log('Script de postinstalación completado.');

