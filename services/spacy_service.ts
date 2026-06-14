import { PythonShell } from 'python-shell';
import path from 'path';

class SpacyService {
private pythonPath: string;

constructor() {
  this.pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');
}

async analyze(text: string, language: 'en' | 'grc' | 'he'): Promise<any> {
  return new Promise((resolve, reject) => {
    PythonShell.run(
      path.join(process.cwd(), 'src', 'ai', 'nlp_service.py'),
      {
        mode: 'json',
        pythonPath: this.pythonPath,
        args: [text, language]
      },
      (err, results) => {
        if (err) reject(err);
        resolve(results ? results[0] : null);
      }
    );
  });
}
}

export const spacyService = new SpacyService();

