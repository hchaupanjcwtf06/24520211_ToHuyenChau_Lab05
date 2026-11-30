import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvidenceCard } from '../src/components/EvidenceCard.jsx';
import { evidenceClips } from '../src/data/evidence.js';

describe('EvidenceCard', () => {
  it('labels each article by its title and reveals a native details disclosure', () => {
    const clip = evidenceClips[0];
    render(<EvidenceCard clip={clip} />);
    expect(screen.getByRole('article', { name: clip.title })).toHaveAttribute('data-evidence-id', clip._id);
    expect(screen.getByRole('heading', { name: clip.title })).toBeInTheDocument();
    const summary = screen.getByText('Thông tin hồ sơ');
    expect(summary.closest('details')).not.toHaveAttribute('open');
    fireEvent.click(summary);
    expect(summary.closest('details')).toHaveAttribute('open');
    expect(screen.getByText(clip.note)).toBeVisible();
  });
});
