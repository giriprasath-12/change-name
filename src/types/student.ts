export interface Student {
  id: string;
  name: string;
  department: string;
  year: string;
  technicalSkills: string[];
  softSkills: string[];
  certifications: string[];
  createdAt: string;
}

export const TECHNICAL_SKILLS = [
  'JavaScript',
  'Python',
  'Java',
  'C++',
  'React',
  'Node.js',
  'SQL',
  'MongoDB',
  'Machine Learning',
  'Data Science',
  'Cloud Computing',
  'DevOps',
  'Mobile Development',
  'UI/UX Design',
  'Git',
];

export const SOFT_SKILLS = [
  'Communication',
  'Leadership',
  'Teamwork',
  'Problem Solving',
  'Critical Thinking',
  'Time Management',
  'Adaptability',
  'Creativity',
  'Public Speaking',
  'Negotiation',
];

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Chemical',
  'Biotechnology',
];

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
