import { Student } from '@/types/student';
import { SkillTag } from './SkillTag';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, GraduationCap, Building2 } from 'lucide-react';
import { useStudents } from '@/context/StudentContext';

interface StudentCardProps {
  student: Student;
}

export function StudentCard({ student }: StudentCardProps) {
  const { deleteStudent } = useStudents();

  return (
    <Card className="shadow-card transition-all duration-300 hover:shadow-elevated animate-fade-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{student.name}</h3>
            <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                {student.department}
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5" />
                {student.year}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteStudent(student.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {student.technicalSkills.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Technical Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.technicalSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} type="technical" />
              ))}
            </div>
          </div>
        )}

        {student.softSkills.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Soft Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.softSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} type="soft" />
              ))}
            </div>
          </div>
        )}

        {student.certifications.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Certifications
            </p>
            <div className="flex flex-wrap gap-1.5">
              {student.certifications.map((cert) => (
                <SkillTag key={cert} skill={cert} type="certification" />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
