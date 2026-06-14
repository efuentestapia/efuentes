import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AdvancedExegesis from '@/components/AdvancedExegesis';
import { databaseService } from '@/services/databaseService';
import { advancedAIService } from '@/services/advancedAIService';

jest.mock('@/services/databaseService');
jest.mock('@/services/advancedAIService');

describe('AdvancedExegesis Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders AdvancedExegesis component', () => {
    render(<AdvancedExegesis />);
    expect(screen.getByText('Advanced Exegesis')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter verse reference (e.g., John 3:16)')).toBeInTheDocument();
    expect(screen.getByText('Perform Exegesis')).toBeInTheDocument();
  });

  test('performs exegesis when button is clicked', async () => {
    const mockAnalysis = { sentiment: 'positive', themes: ['love', 'salvation'] };
    (advancedAIService.performExegesis as jest.Mock).mockResolvedValue(mockAnalysis);

    render(<AdvancedExegesis />);

    fireEvent.change(screen.getByPlaceholderText('Enter verse reference (e.g., John 3:16)'), { target: { value: 'John 3:16' } });
    fireEvent.click(screen.getByText('Perform Exegesis'));

    await waitFor(() => {
      expect(screen.getByText('Exegesis for John 3:16')).toBeInTheDocument();
      expect(screen.getByText(JSON.stringify(mockAnalysis, null, 2))).toBeInTheDocument();
    });

    expect(databaseService.addExegesisResult).toHaveBeenCalledWith(expect.objectContaining({
      verseReference: 'John 3:16',
      analysis: mockAnalysis,
    }));
  });

  test('displays cached exegesis result', async () => {
    const cachedResult = {
      verseReference: 'John 3:16',
      analysis: { sentiment: 'positive', themes: ['love', 'salvation'] },
      lastModified: new Date(),
    };
    (databaseService.getExegesisResultByReference as jest.Mock).mockResolvedValue(cachedResult);

    render(<AdvancedExegesis />);

    fireEvent.change(screen.getByPlaceholderText('Enter verse reference (e.g., John 3:16)'), { target: { value: 'John 3:16' } });

    await waitFor(() => {
      expect(screen.getByText('Exegesis for John 3:16')).toBeInTheDocument();
      expect(screen.getByText(JSON.stringify(cachedResult.analysis, null, 2))).toBeInTheDocument();
    });
  });

  test('handles error during exegesis', async () => {
    (advancedAIService.performExegesis as jest.Mock).mockRejectedValue(new Error('API Error'));

    render(<AdvancedExegesis />);

    fireEvent.change(screen.getByPlaceholderText('Enter verse reference (e.g., John 3:16)'), { target: { value: 'John 3:16' } });
    fireEvent.click(screen.getByText('Perform Exegesis'));

    await waitFor(() => {
      expect(screen.getByText('An error occurred while performing exegesis. Please try again.')).toBeInTheDocument();
    });
  });
});

