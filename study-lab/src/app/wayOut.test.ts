import { describe, expect, it } from 'vitest';
import { parentPath } from './wayOut.ts';

describe('parentPath', () => {
  it('has no step up from the first page', () => {
    expect(parentPath('/')).toBeNull();
    expect(parentPath('')).toBeNull();
  });
  it('goes from a section to the first page', () => {
    expect(parentPath('/flashcards')).toBe('/');
    expect(parentPath('/results/')).toBe('/');
    expect(parentPath('/activities/spacing')).toBe('/');
    expect(parentPath('/no-such-page')).toBe('/');
  });
  it('goes from a run to its activity', () => {
    expect(parentPath('/activities/spacing/run/abc')).toBe('/activities/spacing');
  });
  it('goes from a page inside a section to the section', () => {
    expect(parentPath('/results/abc')).toBe('/results');
    expect(parentPath('/results/class')).toBe('/results');
    expect(parentPath('/mnemonics/new')).toBe('/mnemonics');
    expect(parentPath('/flashcards/deck1')).toBe('/flashcards');
  });
  it('goes from a deck review to the deck', () => {
    expect(parentPath('/flashcards/deck1/review')).toBe('/flashcards/deck1');
  });
});
