const { execSync } = require('child_process');
const path = require('path');

function verifyPython() {
  console.log('Verificando configuración de Python...');

  const pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');

  try {
    const pythonVersion = execSync(`"${pythonPath}" --version`, { encoding: 'utf8' });
    console.log('Versión de Python:', pythonVersion.trim());

    const pipList = execSync(`"${pythonPath}" -m pip list`, { encoding: 'utf8' });
    console.log('Paquetes instalados:\n', pipList);

    console.log('Python está correctamente configurado.');
  } catch (error) {
    console.error('Error al verificar Python:', error.message);
    console.log('Asegúrese de que Python esté instalado y configurado correctamente en su sistema Windows.');
  }
}

verifyPython();

