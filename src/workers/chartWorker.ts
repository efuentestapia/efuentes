import { ChartConfiguration } from 'chart.js';

self.onmessage = async (event) => {
  const { action, data } = event.data;

  switch (action) {
    case 'wordFrequency':
      self.postMessage(createWordFrequencyChartData(data));
      break;
    case 'sentimentAnalysis':
      self.postMessage(createSentimentAnalysisChartData(data));
      break;
    default:
      self.postMessage({ error: 'Unknown action' });
  }
};

function createWordFrequencyChartData(text: string): ChartConfiguration {
  const words = text.toLowerCase().split(/\s+/);
  const frequency: { [key: string]: number } = {};
  words.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  const sortedWords = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20);

  return {
    type: 'bar',
    data: {
      labels: sortedWords.map(([word]) => word),
      datasets: [{
        label: 'Word Frequency',
        data: sortedWords.map(([, count]) => count),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  };
}

function createSentimentAnalysisChartData(text: string): ChartConfiguration {
  // This is a simplified sentiment analysis. In a real-world scenario,
  // you would use a more sophisticated sentiment analysis algorithm.
  const words = text.toLowerCase().split(/\s+/);
  const positiveWords = ['good', 'great', 'excellent', 'wonderful', 'amazing'];
  const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'poor'];

  let positiveCount = 0;
  let negativeCount = 0;
  let neutralCount = 0;

  words.forEach(word => {
    if (positiveWords.includes(word)) positiveCount++;
    else if (negativeWords.includes(word)) negativeCount++;
    else neutralCount++;
  });

  return {
    type: 'pie',
    data: {
      labels: ['Positive', 'Negative', 'Neutral'],
      datasets: [{
        data: [positiveCount, negativeCount, neutralCount],
        backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)', 'rgba(255, 206, 86, 0.6)'],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Sentiment Analysis'
        }
      }
    }
  };
}

