const { PythonShell } = require('python-shell');
const path = require('path');

const pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');

const testModels = async () => {
  const options = {
    mode: 'text',
    pythonPath: pythonPath,
    pythonOptions: ['-u'], // salida sin búfer
    scriptPath: path.join(process.cwd(), 'src', 'ai'),
  };

  try {
    const result = await new Promise((resolve, reject) => {
      PythonShell.run('test_spacy_models.py', options, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });

    console.log(result.join('\n'));
  } catch (error) {
    console.error('Error al probar los modelos de spaCy:', error.message);
  }
};

testModels();

