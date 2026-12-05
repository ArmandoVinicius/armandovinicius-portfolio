import { describe, expect, it } from 'vitest';
import enJSON from '../locale/en.json';
import ptJSON from '../locale/pt.json';

describe('i18n locale parity', () => {
  const enKeys = Object.keys(enJSON.translation).sort();
  const ptKeys = Object.keys(ptJSON.translation).sort();

  it('has identical keys in en.json and pt.json', () => {
    expect(enKeys).toEqual(ptKeys);
  });

  it('has non-empty string values for all translation keys', () => {
    for (const key of enKeys) {
      expect(typeof enJSON.translation[key]).toBe('string');
      expect(enJSON.translation[key].trim().length).toBeGreaterThan(0);
      expect(typeof ptJSON.translation[key]).toBe('string');
      expect(ptJSON.translation[key].trim().length).toBeGreaterThan(0);
    }
  });
});
