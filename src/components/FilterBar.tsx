import { Sparkles } from 'lucide-react';
import type { CertificationPack } from '../types/certification';
import type {
  DomainId,
  FilterPool,
  RandomizerStrategy,
  StudyFilters,
} from '../types/question';

interface PoolCounts {
  all: number;
  latest: number;
  missed: number;
  bookmarked: number;
  ai: number;
}

interface FilterBarProps {
  certification: CertificationPack;
  filters: StudyFilters;
  poolCounts: PoolCounts;
  onChangeFilters: (next: StudyFilters) => void;
  onOpenAiGenerate: () => void;
}

export function FilterBar({
  certification,
  filters,
  poolCounts,
  onChangeFilters,
  onOpenAiGenerate,
}: FilterBarProps) {
  const poolOptions: Array<{ id: FilterPool; label: string }> = [
    { id: 'all', label: 'All questions' },
    { id: 'latest', label: certification.latestFeatureLabel },
    { id: 'missed', label: 'Missed' },
    { id: 'bookmarked', label: 'Bookmarked' },
    { id: 'ai', label: 'AI bank' },
  ];

  return (
    <section className="filter-panel" aria-label="Question filters">
      <div className="filter-row">
        <div className="filter-group">
          <label className="control-label" htmlFor="domain-filter">
            Domain
          </label>
          <select
            id="domain-filter"
            className="select-input"
            value={String(filters.domain)}
            onChange={(e) => {
              const raw = e.target.value;
              const domain: DomainId | 'all' =
                raw === 'all' ? 'all' : (Number(raw) as DomainId);
              onChangeFilters({ ...filters, domain });
            }}
          >
            <option value="all">All domains (exam-weighted)</option>
            {certification.domains.map((d) => (
              <option key={d.id} value={String(d.id)}>
                Domain {d.id}: {d.shortName} ({Math.round(d.examWeight * 100)}%)
              </option>
            ))}
          </select>

          <label className="control-label" htmlFor="strategy-filter">
            Order
          </label>
          <select
            id="strategy-filter"
            className="select-input"
            value={filters.strategy}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                strategy: e.target.value as RandomizerStrategy,
              })
            }
          >
            <option value="exam-weighted">Exam-weighted random</option>
            <option value="weakness-first">Weakest domains first</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn--primary"
          onClick={onOpenAiGenerate}
        >
          <Sparkles size={15} aria-hidden="true" />
          <span>Generate with AI</span>
        </button>
      </div>

      <div className="pool-pills" role="group" aria-label="Question pool">
        {poolOptions.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`pill-btn ${filters.pool === item.id ? 'is-active' : ''}`}
            onClick={() => onChangeFilters({ ...filters, pool: item.id })}
          >
            <span>{item.label}</span>
            <span className="pill-count">{poolCounts[item.id]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
