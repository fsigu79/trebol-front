import { describe, expect, it } from 'vitest';
import { safeExternalUrl } from './farm-page';

describe('safeExternalUrl', () => {
  it('acepta http(s)', () => {
    expect(safeExternalUrl('https://www.youtube.com/@trebolroses')).toBe('https://www.youtube.com/@trebolroses');
  });
  it('rechaza otros esquemas y textos que no son URL', () => {
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(safeExternalUrl('#')).toBeNull();
  });
});
