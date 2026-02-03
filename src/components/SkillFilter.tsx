import { useState } from 'react';
import { TECHNICAL_SKILLS, SOFT_SKILLS } from '@/types/student';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X, Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SkillFilterProps {
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function SkillFilter({
  selectedSkills,
  onSkillsChange,
  searchQuery,
  onSearchChange,
}: SkillFilterProps) {
  const [showFilters, setShowFilters] = useState(false);
  const allSkills = [...TECHNICAL_SKILLS, ...SOFT_SKILLS];

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onSkillsChange(selectedSkills.filter((s) => s !== skill));
    } else {
      onSkillsChange([...selectedSkills, skill]);
    }
  };

  const clearFilters = () => {
    onSkillsChange([]);
    onSearchChange('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, department..."
            className="bg-card pl-9"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className={cn(showFilters && 'bg-secondary')}
        >
          <Filter className="mr-2 h-4 w-4" />
          Filters
          {selectedSkills.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {selectedSkills.length}
            </Badge>
          )}
        </Button>
        {(selectedSkills.length > 0 || searchQuery) && (
          <Button variant="ghost" onClick={clearFilters}>
            <X className="mr-2 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {showFilters && (
        <div className="animate-slide-up rounded-xl border border-border bg-card p-4 shadow-soft">
          <div className="space-y-4">
            <div>
              <h4 className="mb-2 text-sm font-medium text-foreground">Technical Skills</h4>
              <div className="flex flex-wrap gap-2">
                {TECHNICAL_SKILLS.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-sm font-medium transition-all duration-200',
                      selectedSkills.includes(skill)
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground'
                    )}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-medium text-foreground">Soft Skills</h4>
              <div className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-sm font-medium transition-all duration-200',
                      selectedSkills.includes(skill)
                        ? 'border-success bg-success text-success-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-success hover:text-foreground'
                    )}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedSkills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedSkills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="cursor-pointer gap-1 hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => toggleSkill(skill)}
            >
              {skill}
              <X className="h-3 w-3" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
