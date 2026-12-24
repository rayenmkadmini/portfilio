/**
 * SkillCategory Component — Rayen Mkadmini Portfolio
 */

import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/Badge';
import type { Skill, SkillCategoryConfig } from '@/types/skill';

interface SkillCategoryProps {
  category: SkillCategoryConfig;
  skills: Skill[];
}

const levelStyles = {
  expert: 'bg-accent/20 text-accent border-accent/30',
  advanced: 'bg-green-500/20 text-green-500 border-green-500/30',
  intermediate: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
  beginner: 'bg-muted/20 text-muted border-muted/30',
};

const levelIcons = {
  expert: '★★★★★',
  advanced: '★★★★☆',
  intermediate: '★★★☆☆',
  beginner: '★★☆☆☆',
};

export function SkillCategory({ category, skills }: SkillCategoryProps) {
  const highlightedSkills = skills.filter(s => s.isHighlighted);
  const otherSkills = skills.filter(s => !s.isHighlighted);

  return (
    <section className="space-y-6" aria-labelledby={`skills-${category.value}-title`}>
      <header>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <span className="text-accent text-heading-lg" aria-hidden="true">{category.icon}</span>
          </div>
          <div>
            <h2 id={`skills-${category.value}-title`} className="text-heading-lg font-semibold text-primary">
              {category.label}
            </h2>
            <p className="text-body-sm text-secondary">{category.description}</p>
          </div>
        </div>
      </header>

      {/* Highlighted Skills */}
      {highlightedSkills.length > 0 && (
        <div className="flex flex-wrap gap-2" role="list" aria-label={`${category.label} - Core Skills`}>
          {highlightedSkills.map(skill => (
            <Badge
              key={skill.id}
              variant="default"
              size="md"
              className={cn(
                'group cursor-default',
                levelStyles[skill.level as keyof typeof levelStyles]
              )}
            >
              <span className="font-medium">{skill.name}</span>
              {skill.yearsOfExperience && (
                <span className="ms-1 opacity-70" dir="ltr">{skill.yearsOfExperience}yr</span>
              )}
              <span className="ms-1 text-caption opacity-60" aria-label={`Proficiency: ${skill.level}`}>
                {levelIcons[skill.level as keyof typeof levelIcons]}
              </span>
            </Badge>
          ))}
        </div>
      )}

      {/* Other Skills */}
      {otherSkills.length > 0 && (
        <div className="flex flex-wrap gap-2" role="list" aria-label={`${category.label} - Other Skills`}>
          {otherSkills.map(skill => (
            <Badge
              key={skill.id}
              variant="default"
              size="sm"
              className={cn(levelStyles[skill.level as keyof typeof levelStyles])}
            >
              <span>{skill.name}</span>
              {skill.yearsOfExperience && (
                <span className="ms-1 opacity-70" dir="ltr">{skill.yearsOfExperience}yr</span>
              )}
            </Badge>
          ))}
        </div>
      )}
    </section>
  );
}