import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useStudents } from '@/context/StudentContext';
import {
  Users,
  GraduationCap,
  Target,
  Award,
  ArrowRight,
  BookOpen,
  Briefcase,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Student Profiles',
    description: 'Comprehensive profiles with technical skills, soft skills, and certifications.',
  },
  {
    icon: Target,
    title: 'Skill Matching',
    description: 'Match students with opportunities based on their skill set.',
  },
  {
    icon: TrendingUp,
    title: 'Skill Analytics',
    description: 'Gain insights into skill distribution across departments.',
  },
];

const benefits = [
  {
    icon: GraduationCap,
    title: 'For Students',
    description: 'Showcase your skills and get matched with relevant opportunities.',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    icon: BookOpen,
    title: 'For Faculty',
    description: 'Form balanced project teams based on diverse skill sets.',
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    icon: Briefcase,
    title: 'For Placement',
    description: 'Quickly identify eligible candidates for recruiters.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
];

export default function Index() {
  const { students } = useStudents();

  const totalSkills = students.reduce(
    (acc, student) =>
      acc + student.technicalSkills.length + student.softSkills.length,
    0
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero px-4 py-16 sm:py-24">
        <div className="container mx-auto text-center">
          <div className="mx-auto max-w-3xl animate-fade-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Award className="h-4 w-4" />
              Centralized Skill Tracking
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Track Student Skills,
              <span className="block text-primary">Unlock Opportunities</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              A centralized platform for colleges to track student skills, match them with opportunities, 
              and help faculty form balanced teams for projects and hackathons.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gradient-primary text-base">
                <Link to="/add-profile">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link to="/students">View Students</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-card px-4 py-12">
        <div className="container mx-auto">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">{students.length}</p>
              <p className="mt-1 text-sm text-muted-foreground">Students Registered</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-success">{totalSkills}</p>
              <p className="mt-1 text-sm text-muted-foreground">Skills Tracked</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent">
                {students.reduce((acc, s) => acc + s.certifications.length, 0)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Certifications</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Key Features</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Everything you need to manage and track student skills effectively.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="shadow-card transition-all duration-300 hover:shadow-elevated animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-secondary/50 px-4 py-16">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Who Benefits?</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Our platform serves students, faculty, and placement coordinators.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Card
                key={benefit.title}
                className="border-0 bg-card shadow-card transition-all duration-300 hover:shadow-elevated animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className={`mb-4 inline-flex rounded-lg ${benefit.bgColor} p-3`}>
                    <benefit.icon className={`h-6 w-6 ${benefit.color}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16">
        <div className="container mx-auto">
          <Card className="overflow-hidden shadow-elevated">
            <CardContent className="gradient-primary p-8 text-center sm:p-12">
              <h2 className="mb-4 text-2xl font-bold text-primary-foreground sm:text-3xl">
                Ready to Get Started?
              </h2>
              <p className="mx-auto mb-6 max-w-xl text-primary-foreground/80">
                Add your first student profile and start tracking skills today.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link to="/add-profile">
                  Add Student Profile
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
