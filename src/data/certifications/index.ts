import type { CertificationPack } from '../../types/certification';
import type { DomainMeta } from '../../types/question';
import { AWS_SAA_C03_PACK } from './awsSaaC03';

export const CERTIFICATION_PACKS: CertificationPack[] = [AWS_SAA_C03_PACK];

export const DEFAULT_CERTIFICATION_ID = AWS_SAA_C03_PACK.id;

export function getCertificationById(id: string): CertificationPack {
  return (
    CERTIFICATION_PACKS.find((pack) => pack.id === id) ?? AWS_SAA_C03_PACK
  );
}

export function getDomainMap(
  domains: DomainMeta[],
): Record<number, DomainMeta> {
  const map: Record<number, DomainMeta> = {};
  for (const domain of domains) {
    map[domain.id] = domain;
  }
  return map;
}
