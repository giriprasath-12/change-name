import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface SkillTagProps {
  skill: string;
  type: 'technical' | 'soft' | 'certification';
  onRemove?: () => void;
  className?: string;
}

export function SkillTag({ skill, type, onRemove, className }: SkillTagProps) {
  const typeClasses = {
    technical: 'skill-tag-technical',
    soft: 'skill-tag-soft',
    certification: 'skill-tag-certification',
  };

  return (
    <span className={cn('skill-tag', typeClasses[type], className)}>
      {skill}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1.5 rounded-full p-0.5 transition-colors hover:bg-foreground/10"
          aria-label={`Remove ${skill}`}
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
}
