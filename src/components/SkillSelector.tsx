import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface SkillSelectorProps {
  skills: string[];
  selectedSkills: string[];
  onToggle: (skill: string) => void;
  type: 'technical' | 'soft';
}

export function SkillSelector({ skills, selectedSkills, onToggle, type }: SkillSelectorProps) {
  const baseClasses = {
    technical: 'border-primary/30 hover:border-primary hover:bg-primary/5',
    soft: 'border-success/30 hover:border-success hover:bg-success/5',
  };

  const selectedClasses = {
    technical: 'bg-primary text-primary-foreground border-primary hover:bg-primary/90',
    soft: 'bg-success text-success-foreground border-success hover:bg-success/90',
  };

  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => {
        const isSelected = selectedSkills.includes(skill);
        return (
          <button
            key={skill}
            type="button"
            onClick={() => onToggle(skill)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200',
              isSelected ? selectedClasses[type] : baseClasses[type]
            )}
          >
            {isSelected && <Check className="h-3.5 w-3.5" />}
            {skill}
          </button>
        );
      })}
    </div>
  );
}
