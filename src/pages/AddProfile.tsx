import { StudentForm } from '@/components/StudentForm';

export default function AddProfile() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground">Add Student Profile</h1>
          <p className="mt-2 text-muted-foreground">
            Create a new student profile with skills and certifications
          </p>
        </div>
        <StudentForm />
      </div>
    </div>
  );
}
