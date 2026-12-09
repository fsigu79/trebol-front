import { slugify } from './slugify';

describe('slugify', () => {
  it.each([
    ['High & Magic Rose', 'high-and-magic-rose'],
    ['Fresh-Cut Roses', 'fresh-cut-roses'],
    ["I'm New to Importing", 'i-m-new-to-importing'],
    ['Cuenca, Ecuador', 'cuenca-ecuador'],
    ['Trébol', 'trebol'],
  ])('%s → %s', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});
