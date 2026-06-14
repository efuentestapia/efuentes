import * as tf from '@tensorflow/tfjs';
import { HfInference } from '@huggingface/inference';
import { PythonShell } from 'python-shell';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as NextJS from 'next';
import * as ChartJS from 'chart.js';

describe('Dependencies', () => {
  test('TensorFlow.js is loaded correctly', () => {
    expect(tf).toBeDefined();
    expect(tf.version).toBeDefined();
  });

  test('Hugging Face Inference is loaded correctly', () => {
    expect(HfInference).toBeDefined();
  });

  test('PythonShell is loaded correctly', () => {
    expect(PythonShell).toBeDefined();
  });

  test('React is loaded correctly', () => {
    expect(React).toBeDefined();
    expect(React.version).toBeDefined();
  });

  test('ReactDOM is loaded correctly', () => {
    expect(ReactDOM).toBeDefined();
    expect(ReactDOM.version).toBeDefined();
  });

  test('Next.js is loaded correctly', () => {
    expect(NextJS).toBeDefined();
  });

  test('Chart.js is loaded correctly', () => {
    expect(ChartJS).toBeDefined();
    expect(ChartJS.Chart).toBeDefined();
  });
});

