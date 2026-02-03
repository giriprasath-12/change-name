import { useState, useMemo } from 'react';
import { useStudents } from '@/context/StudentContext';
import { TECHNICAL_SKILLS, SOFT_SKILLS } from '@/types/student';
import { StudentCard } from '@/components/StudentCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Target, Users, Search, X, Sparkles } from 'lucide-react';

export default function Opportunities() {
  const { students } = useStudents();
  const [opportunityName, setOpportunityName] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const allSkills = [...TECHNICAL_SKILLS, ...SOFT_SKILLS];

  const toggleSkill = (skill: string) => {
    setRequiredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const eligibleStudents = useMemo(() => {
    if (requiredSkills.length === 0) return [];

    return students.filter((student) => {
      const allStudentSkills = [
        ...student.technicalSkills,
        ...student.softSkills,
      ];
      return requiredSkills.every((skill) => allStudentSkills.includes(skill));
    });
  }, [students, requiredSkills]);

  const handleSearch = () => {
    if (requiredSkills.length > 0) {
      setShowResults(true);
    }
  };

  const clearSearch = () => {
    setRequiredSkills([]);
    setOpportunityName('');
    setShowResults(false);
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground">Opportunity Matching</h1>
          <p className="mt-2 text-muted-foreground">
            Find eligible students for internships, hackathons, and projects
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Define Opportunity Requirements
              </CardTitle>
              <CardDescription>
                Select the skills required for this opportunity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="opportunity-name">Opportunity Name (Optional)</Label>
                <Input
                  id="opportunity-name"
                  value={opportunityName}
                  onChange={(e) => setOpportunityName(e.target.value)}
                  placeholder="e.g., Summer Internship at Tech Corp"
                  className="bg-background"
                />
              </div>

              <div className="space-y-3">
                <Label>Required Skills</Label>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill) => {
                    const isSelected = requiredSkills.includes(skill);
                    const isTechnical = TECHNICAL_SKILLS.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={cn(
                          'rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200',
                          isSelected
                            ? isTechnical
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-success bg-success text-success-foreground'
                            : 'border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                        )}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              {requiredSkills.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 rounded-lg bg-secondary/50 p-3">
                  <span className="text-sm font-medium text-foreground">Selected:</span>
                  {requiredSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="cursor-pointer gap-1"
                      onClick={() => toggleSkill(skill)}
                    >
                      {skill}
                      <X className="h-3 w-3" />
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={handleSearch}
                  disabled={requiredSkills.length === 0}
                  className="gradient-primary flex-1"
                >
                  <Search className="mr-2 h-4 w-4" />
                  Find Eligible Students
                </Button>
                {(requiredSkills.length > 0 || opportunityName) && (
                  <Button variant="outline" onClick={clearSearch}>
                    <X className="mr-2 h-4 w-4" />
                    Clear
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {showResults && (
            <div className="animate-slide-up space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold text-foreground">
                    {opportunityName || 'Matching Results'}
                  </h2>
                </div>
                <Badge variant="secondary" className="text-sm">
                  {eligibleStudents.length} eligible
                </Badge>
              </div>

              {eligibleStudents.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {eligibleStudents.map((student) => (
                    <StudentCard key={student.id} student={student} />
                  ))}
                </div>
              ) : (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Users className="mb-4 h-12 w-12 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-medium text-foreground">
                      No Eligible Students
                    </h3>
                    <p className="text-center text-sm text-muted-foreground">
                      No students match all the required skills.
                      <br />
                      Try selecting fewer skills or add more student profiles.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
