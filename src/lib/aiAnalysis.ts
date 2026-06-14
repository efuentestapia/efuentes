import { huggingFaceService } from '../services/huggingFaceService';
import { tensorflowService } from '../services/tensorflowService';
import * as tf from '@tensorflow/tfjs';

export async function generateBiblicalCommentary(verse: string): Promise<string> {
  const prompt = `Verse: "${verse}"
Generate a brief commentary on this biblical verse:`;
  return await huggingFaceService.generateText(prompt, 200);
}

export async function analyzeSentimentBiblical(text: string): Promise<string> {
  const embedding = await huggingFaceService.getEmbeddings(text);
  const sentimentTensor = tf.tensor2d([embedding]);
  const prediction = await tensorflowService.classifyText(sentimentTensor);
  sentimentTensor.dispose();
  return prediction;
}

export async function findRelatedVerses(verse: string): Promise<string[]> {
  const prompt = `Verse: "${verse}"
Find three related Bible verses:`;
  const result = await huggingFaceService.generateText(prompt, 150);
  return result.split('\n').filter(line => line.trim() !== '');
}

export async function generateStudyQuestions(passage: string): Promise<string[]> {
  const prompt = `Bible passage: "${passage}"
Generate three study questions based on this passage:`;
  const result = await huggingFaceService.generateText(prompt, 200);
  return result.split('\n').filter(line => line.trim() !== '');
}

