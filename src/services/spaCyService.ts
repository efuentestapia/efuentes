import { PythonShell } from 'python-shell';
import path from 'path';

interface AnalysisResult {
  tokens: string[];
  lemmas: string[];
  pos: string[];
  entities: [string, string][];
}

class SpaCyService {
  private pythonPath: string;

  constructor() {
    this.pythonPath = path.join(process.cwd(), 'python_env', 'Scripts', 'python.exe');
  }

  private async runPythonScript(scriptName: string, args: string[]): Promise<AnalysisResult> {
    const options = {
      mode: 'json',
      pythonPath: this.pythonPath,
      scriptPath: path.join(process.cwd(), 'src', 'ai'),
      args: args
    };

    return new Promise((resolve, reject) => {
      PythonShell.run(scriptName, options, (err, results) => {
        if (err) reject(err);
        resolve(results ? results[0] as AnalysisResult : { tokens: [], lemmas: [], pos: [], entities: [] });
      });
    });
  }

  async analyze(text: string, language: 'en' | 'grc' | 'he'): Promise<AnalysisResult> {
    return this.runPythonScript('analyze_text.py', [text, language]);
  }

  async getLexicalAnalysis(text: string, language: 'en' | 'grc' | 'he'): Promise<string[]> {
    const analysis = await this.analyze(text, language);
    return analysis.lemmas;
  }

  async getMorphologicalAnalysis(text: string, language: 'en' | 'grc' | 'he'): Promise<string[]> {
    const analysis = await this.analyze(text, language);
    return analysis.pos;
  }

  async getNamedEntities(text: string, language: 'en' | 'grc' | 'he'): Promise<[string, string][]> {
    const analysis = await this.analyze(text, language);
    return analysis.entities;
  }
}

export const spaCyService = new SpaCyService();

