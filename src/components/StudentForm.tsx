import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudents } from '@/context/StudentContext';
import { TECHNICAL_SKILLS, SOFT_SKILLS, DEPARTMENTS, YEARS } from '@/types/student';
import { SkillSelector } from './SkillSelector';
import { SkillTag } from './SkillTag';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, X, Save, UserPlus } from 'lucide-react';

export function StudentForm() {
  const navigate = useNavigate();
  const { addStudent } = useStudents();

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [technicalSkills, setTechnicalSkills] = useState<string[]>([]);
  const [softSkills, setSoftSkills] = useState<string[]>([]);
  const [certifications, setCertifications] = useState<string[]>([]);
  const [newCertification, setNewCertification] = useState('');

  const toggleTechnicalSkill = (skill: string) => {
    setTechnicalSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleSoftSkill = (skill: string) => {
    setSoftSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const addCertification = () => {
    if (newCertification.trim() && !certifications.includes(newCertification.trim())) {
      setCertifications((prev) => [...prev, newCertification.trim()]);
      setNewCertification('');
    }
  };

  const removeCertification = (cert: string) => {
    setCertifications((prev) => prev.filter((c) => c !== cert));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !department || !year) {
      toast.error('Please fill in all required fields');
      return;
    }

    addStudent({
      name: name.trim(),
      department,
      year,
      technicalSkills,
      softSkills,
      certifications,
    });

    toast.success('Student profile created successfully!');
    navigate('/students');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            Basic Information
          </CardTitle>
          <CardDescription>Enter the student's personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter student's full name"
              className="bg-background"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {DEPARTMENTS.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year">Year *</Label>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Technical Skills</CardTitle>
          <CardDescription>Select all applicable technical skills</CardDescription>
        </CardHeader>
        <CardContent>
          <SkillSelector
            skills={TECHNICAL_SKILLS}
            selectedSkills={technicalSkills}
            onToggle={toggleTechnicalSkill}
            type="technical"
          />
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Soft Skills</CardTitle>
          <CardDescription>Select all applicable soft skills</CardDescription>
        </CardHeader>
        <CardContent>
          <SkillSelector
            skills={SOFT_SKILLS}
            selectedSkills={softSkills}
            onToggle={toggleSoftSkill}
            type="soft"
          />
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Certifications</CardTitle>
          <CardDescription>Add any relevant certifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newCertification}
              onChange={(e) => setNewCertification(e.target.value)}
              placeholder="e.g., AWS Cloud Practitioner"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCertification();
                }
              }}
              className="bg-background"
            />
            <Button type="button" onClick={addCertification} variant="secondary">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {certifications.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <SkillTag
                  key={cert}
                  skill={cert}
                  type="certification"
                  onRemove={() => removeCertification(cert)}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Button type="submit" size="lg" className="w-full gradient-primary">
        <Save className="mr-2 h-4 w-4" />
        Save Profile
      </Button>
    </form>
  );
}
