import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '@/context/StudentContext';
import { StudentCard } from '@/components/StudentCard';
import { SkillFilter } from '@/components/SkillFilter';
import { Button } from '@/components/ui/button';
import { UserPlus, Users } from 'lucide-react';

export default function Students() {
  const { students } = useStudents();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        student.name.toLowerCase().includes(searchLower) ||
        student.department.toLowerCase().includes(searchLower) ||
        student.year.toLowerCase().includes(searchLower);

      // Skill filter
      const allStudentSkills = [
        ...student.technicalSkills,
        ...student.softSkills,
      ];
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((skill) => allStudentSkills.includes(skill));

      return matchesSearch && matchesSkills;
    });
  }, [students, selectedSkills, searchQuery]);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Student Directory</h1>
            <p className="mt-1 text-muted-foreground">
              {filteredStudents.length} of {students.length} students
            </p>
          </div>
          <Button asChild className="gradient-primary">
            <Link to="/add-profile">
              <UserPlus className="mr-2 h-4 w-4" />
              Add Student
            </Link>
          </Button>
        </div>

        <div className="mb-6">
          <SkillFilter
            selectedSkills={selectedSkills}
            onSkillsChange={setSelectedSkills}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {filteredStudents.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <Users className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-medium text-foreground">No Students Found</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {students.length === 0
                ? 'Get started by adding your first student profile.'
                : 'Try adjusting your filters to find students.'}
            </p>
            {students.length === 0 && (
              <Button asChild className="gradient-primary">
                <Link to="/add-profile">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add First Student
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
