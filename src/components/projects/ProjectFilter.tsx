/**
 * ProjectFilter Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface ProjectFilterProps {
  categories: FilterOption[];
  technologies?: FilterOption[];
  statuses?: FilterOption[];
  onFilterChange?: (filters: { category?: string; technology?: string; status?: string }) => void;
}

export function ProjectFilter({ categories, technologies, statuses, onFilterChange }: ProjectFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState<string | null>(null);

  const hasActiveFilters = activeCategory !== 'all' || activeTech || activeStatus;

  const handleCategoryChange = (value: string | null) => {
    setActiveCategory(value || 'all');
    onFilterChange?.({ category: value === 'all' || value === null ? undefined : value, technology: activeTech || undefined, status: activeStatus || undefined });
  };

  const handleTechChange = (value: string | null) => {
    setActiveTech(value);
    onFilterChange?.({ category: activeCategory === 'all' ? undefined : activeCategory, technology: value || undefined, status: activeStatus || undefined });
  };

  const handleStatusChange = (value: string | null) => {
    setActiveStatus(value);
    onFilterChange?.({ category: activeCategory === 'all' ? undefined : activeCategory, technology: activeTech || undefined, status: value || undefined });
  };

  const clearFilters = () => {
    setActiveCategory('all');
    setActiveTech(null);
    setActiveStatus(null);
    onFilterChange?.({ category: undefined, technology: undefined, status: undefined });
  };

  const renderFilterGroup = ({
    label,
    options,
    activeValue,
    onChange,
  }: {
    label: string;
    options: FilterOption[];
    activeValue: string | null;
    onChange: (value: string | null) => void;
    allowClear?: boolean;
  }) => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-body-sm text-muted">{label}:</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map(option => (
          <Button
            key={option.value}
            variant={activeValue === option.value ? 'primary' : 'outline'}
            size="sm"
            onClick={() => onChange(activeValue === option.value ? null : option.value)}
            aria-pressed={activeValue === option.value}
          >
            {option.label}
            {option.count !== undefined && (
              <span className="ms-1.5 px-1.5 py-0.5 text-caption bg-tertiary rounded-full">
                {option.count}
              </span>
            )}
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4" role="search" aria-label="Project filters">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {renderFilterGroup({
          label: 'Category',
          options: categories,
          activeValue: activeCategory === 'all' ? null : activeCategory,
          onChange: handleCategoryChange,
        })}

        {technologies && technologies.length > 0 && renderFilterGroup({
          label: 'Technology',
          options: technologies,
          activeValue: activeTech,
          onChange: handleTechChange,
          allowClear: true,
        })}

        {statuses && statuses.length > 0 && renderFilterGroup({
          label: 'Status',
          options: statuses,
          activeValue: activeStatus,
          onChange: handleStatusChange,
          allowClear: true,
        })}
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="flex items-center gap-1.5">
          <X className="h-4 w-4" aria-hidden="true" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}