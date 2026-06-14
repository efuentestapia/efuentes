import * as tf from '@tensorflow/tfjs';

export async function optimizeForDevice() {
  // Detectar si estamos en un dispositivo móvil o de escritorio
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    // Configurar para dispositivos móviles
    await tf.ready();
    tf.setBackend('webgl');
    const gl = await tf.backend().getGPGPUContext().gl;
    if (gl) {
      if (gl.getParameter(gl.VERSION).indexOf('OpenGL ES 3.0') === -1) {
        // Si no es compatible con OpenGL ES 3.0, usar un modelo más pequeño
        console.log('Using smaller model for mobile device');
        return 'small';
      }
    }
  } else {
    // Configurar para escritorio
    await tf.ready();
    if (tf.getBackend() === 'webgl') {
      // Si WebGL está disponible, usar el modelo completo
      console.log('Using full model for desktop');
      return 'full';
    }
  }

  // Por defecto, usar el modelo mediano
  console.log('Using medium model');
  return 'medium';
}

