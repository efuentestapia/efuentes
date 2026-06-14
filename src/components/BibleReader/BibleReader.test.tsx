import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BibleReader from './index';

describe('BibleReader', () => {
  it('renders the Bible reader component', () => {
    render(<BibleReader />);
    expect(screen.getByText(/Select a book/i)).toBeInTheDocument();
  });

  it('allows selecting a book', async () => {
    render(<BibleReader />);
    const select = screen.getByLabelText(/Select a book/i);
    fireEvent.change(select, { target: { value: 'Genesis' } });
    expect(await screen.findByText(/Genesis/i)).toBeInTheDocument();
  });

  it('displays verses when a chapter is selected', async () => {
    render(<BibleReader />);
    const bookSelect = screen.getByLabelText(/Select a book/i);
    fireEvent.change(bookSelect, { target: { value: 'Genesis' } });
    const chapterSelect = await screen.findByLabelText(/Select a chapter/i);
    fireEvent.change(chapterSelect, { target: { value: '1' } });
    expect(await screen.findByText(/In the beginning/i)).toBeInTheDocument();
  });
});

