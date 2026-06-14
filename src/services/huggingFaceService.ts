import { HfInference } from '@huggingface/inference';

class HuggingFaceService {
  private inference: HfInference;
  private modelName: string;

  constructor(apiKey: string, modelName: string = 'EleutherAI/gpt-neo-125M') {
    this.inference = new HfInference(apiKey);
    this.modelName = modelName;
  }

  async generateText(prompt: string, maxLength: number = 100): Promise<string> {
    try {
      const result = await this.inference.textGeneration({
        model: this.modelName,
        inputs: prompt,
        parameters: {
          max_new_tokens: maxLength,
          temperature: 0.7,
          top_p: 0.95,
          do_sample: true,
        },
      });
      return result.generated_text;
    } catch (error) {
      console.error('Error generating text:', error);
      throw error;
    }
  }

  async getEmbeddings(text: string): Promise<number[]> {
    try {
      const result = await this.inference.featureExtraction({
        model: 'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2',
        inputs: text,
      });
      return result;
    } catch (error) {
      console.error('Error getting embeddings:', error);
      throw error;
    }
  }
}

export const huggingFaceService = new HuggingFaceService(process.env.HUGGINGFACE_API_KEY || '');

