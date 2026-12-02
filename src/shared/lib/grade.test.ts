import { describe, expect, it } from 'vitest';

import { grade } from './grade';

describe('grade', () => {
  it('accepts the exact answer', () => {
    expect(grade('je parle', 'je parle')).toBe('ok');
  });

  it("accepts elided j' when the pronoun is je", () => {
    expect(grade("j'aime", 'aime', 'je')).toBe('ok');
    expect(grade('j’ai', 'ai', 'je')).toBe('ok');
    expect(grade('je parle', 'parle', 'je')).toBe('ok');
  });
});
