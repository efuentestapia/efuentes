const { execSync } = require('child_process');
const path = require('path');

function exportOnnxModels() {
  console.log('Exporting spaCy models to ONNX format...');

  const pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');
  const scriptPath = path.join(process.cwd(), 'python', 'export_spacy_to_onnx.py');

  const models = [
    { name: 'en_core_web_sm', output: 'en_nlp_model.onnx' },
    { name: 'grc_core_news_sm', output: 'grc_nlp_model.onnx' },
    { name: 'he_core_news_sm', output: 'he_nlp_model.onnx' }
  ];

  models.forEach(model => {
    const outputPath = path.join(process.cwd(), 'src', 'models', model.output);
    const command = `"${pythonPath}" "${scriptPath}" ${model.name} "${outputPath}"`;
    
    try {
      execSync(command, { stdio: 'inherit' });
      console.log(`Successfully exported ${model.name} to ONNX format.`);
    } catch (error) {
      console.error(`Error exporting ${model.name} to ONNX format:`, error);
    }
  });

  console.log('ONNX model export complete.');
}

exportOnnxModels();

