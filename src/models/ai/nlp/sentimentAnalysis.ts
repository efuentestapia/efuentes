export function analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
  // Simple sentiment analysis (replace with more sophisticated logic)
  const positiveWords = ['good', 'great', 'excellent'];
  const negativeWords = ['bad', 'awful', 'terrible'];

  const words = text.toLowerCase().split(/\s+/);
  let score = 0;

  words.forEach(word => {
    if (positiveWords.includes(word)) score++;
    if (negativeWords.includes(word)) score--;
  });

  if (score > 0) return 'positive';
  if (score < 0) return 'negative';
  return 'neutral';
}

