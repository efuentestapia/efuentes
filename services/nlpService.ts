import { spacyService } from './spacy_service';
import { onnxService } from './onnx_service';
import * as ort from 'onnxruntime-web';

class NLPService {
async analyzeText(text: string, language: 'en' | 'grc' | 'he') {
  try {
    // Intentar usar el modelo ONNX primero
    const modelName = `${language}_nlp_model`;
    const inputTensor = new ort.Tensor('string', [text], [1]);
    const result = await onnxService.runInference(modelName, inputTensor);
    
    if (result) {
      // Procesar el resultado del modelo ONNX
      return this.processOnnxResult(result);
    } else {
      // Si no se pudo usar el modelo ONNX, usar spaCy como fallback
      return await spacyService.analyze(text, language);
    }
  } catch (error) {
    console.error('Error in NLP analysis:', error);
    throw error;
  }
}

private processOnnxResult(result: ort.Tensor): any {
  // Implementar el procesamiento del resultado del modelo ONNX
  // Este es un ejemplo simplificado, ajustar según la estructura real del resultado
  const data = result.data as Float32Array;
  return {
    tokens: this.extractTokens(data),
    entities: this.extractEntities(data),
    sentences: this.extractSentences(data)
  };
}

private extractTokens(data: Float32Array): Array<{text: string, lemma: string, pos: string, tag: string}> {
  // Implementar la extracción de tokens del resultado del modelo ONNX
  // Este es un ejemplo simplificado, ajustar según la estructura real del resultado
  return [];
}

private extractEntities(data: Float32Array): Array<{text: string, label: string}> {
  // Implementar la extracción de entidades del resultado del modelo ONNX
  // Este es un ejemplo simplificado, ajustar según la estructura real del resultado
  return [];
}

private extractSentences(data: Float32Array): string[] {
  // Implementar la extracción de oraciones del resultado del modelo ONNX
  // Este es un ejemplo simplificado, ajustar según la estructura real del resultado
  return [];
}

async lemmatize(text: string, language: 'en' | 'grc' | 'he') {
  const analysis = await this.analyzeText(text, language);
  return analysis.tokens.map(token => token.lemma);
}

async extractEntities(text: string, language: 'en' | 'grc' | 'he') {
  const analysis = await this.analyzeText(text, language);
  return analysis.entities;
}

async getSentences(text: string, language: 'en' | 'grc' | 'he') {
  const analysis = await this.analyzeText(text, language);
  return analysis.sentences;
}
}

export const nlpService = new NLPService();

