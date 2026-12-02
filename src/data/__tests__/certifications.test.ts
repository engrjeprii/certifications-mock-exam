import { describe, expect, it } from 'vitest';
import {
  CERTIFICATION_PACKS,
  DEFAULT_CERTIFICATION_ID,
  getCertificationById,
  getDomainMap,
} from '../certifications';

describe('CERTIFICATION_PACKS registry', () => {
  it('contains unique certification IDs and valid domain weights summing to ~1.0', () => {
    expect(CERTIFICATION_PACKS.length).toBeGreaterThanOrEqual(1);
    const ids = new Set(CERTIFICATION_PACKS.map((p) => p.id));
    expect(ids.size).toBe(CERTIFICATION_PACKS.length);

    for (const pack of CERTIFICATION_PACKS) {
      const weightSum = pack.domains.reduce((sum, d) => sum + d.examWeight, 0);
      expect(weightSum).toBeCloseTo(1, 2);
      expect(pack.passingScorePct).toBeGreaterThan(0);
      expect(pack.passingScorePct).toBeLessThanOrEqual(100);
      expect(pack.questions.length).toBeGreaterThan(0);
      expect(Object.keys(getDomainMap(pack.domains))).toHaveLength(
        pack.domains.length,
      );
    }
  });

  it('resolves known certification IDs and falls back cleanly on unknown IDs', () => {
    const defaultPack = getCertificationById(DEFAULT_CERTIFICATION_ID);
    expect(defaultPack.id).toBe('aws-saa-c03');
    expect(defaultPack.code).toBe('SAA-C03');

    const fallbackPack = getCertificationById('non-existent-cert');
    expect(fallbackPack.id).toBe(DEFAULT_CERTIFICATION_ID);
  });
});
