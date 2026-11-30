import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvidenceGrid } from '../src/components/EvidenceGrid.jsx';
import { evidenceClips } from '../src/data/evidence.js';

describe('EvidenceGrid derived rendering', () => {
  it('renders exactly the requested page without intermediate state', () => {
    render(<EvidenceGrid clips={evidenceClips} page={2} pageSize={6} />);
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.queryByRole('heading', { name: evidenceClips[0].title })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: evidenceClips[6].title })).toBeInTheDocument();
  });

  it('keeps disclosure state attached to the document ID after reordering', () => {
    const { rerender } = render(<EvidenceGrid clips={evidenceClips} page={1} pageSize={12} />);
    const firstArticle = screen.getByRole('article', { name: evidenceClips[0].title });
    fireEvent.click(within(firstArticle).getByText('Thông tin hồ sơ'));
    rerender(<EvidenceGrid clips={[...evidenceClips].reverse()} page={1} pageSize={12} />);
    const sameArticle = screen.getByRole('article', { name: evidenceClips[0].title });
    expect(sameArticle.querySelector('details')).toHaveAttribute('open');
    expect(screen.getByRole('article', { name: evidenceClips[11].title }).querySelector('details')).not.toHaveAttribute('open');
  });
});
