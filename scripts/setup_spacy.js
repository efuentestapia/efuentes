const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function setupSpaCy() {
  console.log('Configurando spaCy...');

  const pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');

  try {
    // Verificar si spaCy está instalado
    execSync(`"${pythonPath}" -c "import spacy"`, { stdio: 'inherit' });
    console.log('spaCy ya está instalado.');
  } catch (error) {
    console.log('Instalando spaCy...');
    execSync(`"${pythonPath}" -m pip install spacy`, { stdio: 'inherit' });
  }

  // Instalar modelos de lenguaje
  const models = ['en_core_web_sm', 'grc_core_news_sm', 'he_core_news_sm'];
  models.forEach(model => {
    try {
      execSync(`"${pythonPath}" -m spacy download ${model}`, { stdio: 'inherit' });
      console.log(`Modelo ${model} instalado correctamente.`);
    } catch (error) {
      console.error(`Error al instalar el modelo ${model}:`, error.message);
    }
  });

  console.log('Configuración de spaCy completada.');
}

setupSpaCy();

