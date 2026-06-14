const { execSync } = require('child_process');

function setupONNX() {
  console.log('Configurando ONNX Runtime...');

  try {
    // Verificar si onnxruntime-node está instalado
    require.resolve('onnxruntime-node');
    console.log('onnxruntime-node ya está instalado.');
  } catch (error) {
    console.log('Instalando onnxruntime-node...');
    execSync('npm install onnxruntime-node', { stdio: 'inherit' });
  }

  console.log('Configuración de ONNX Runtime completada.');
}

setupONNX();

