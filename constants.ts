import { GraduationCap, Users, Zap, BookOpen, Target, ShieldCheck } from 'lucide-react';
import { ServiceTier, Stat, NavItem, ResourceItem } from './types';
import satImage from './components/assets/SAT.png';
import calculusImage from './components/assets/calculus.png';
import learningImage from './components/assets/learning.png';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Live Classes', href: '#classes' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Resources', href: '#resources' },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: '1',
    title: 'Private Mentorship',
    description: '1-on-1 personalized instruction tailored to your unique learning style and goals.',
    features: ['Dedicated Mentor', 'Customized Learning Plan', 'Flexible Scheduling', 'Session Recordings'],
    icon: GraduationCap,
    popular: true,
  },
  {
    id: '2',
    title: 'Live Group Mastery',
    description: 'Interactive small-group sessions focused on collaborative problem solving.',
    features: ['Max 6 Students', 'Peer Collaboration', 'Structured Curriculum', 'Lower Cost Per Hour'],
    icon: Users,
  },
  {
    id: '3',
    title: 'Self-Paced Diagnostics',
    description: 'AI-driven assessments to identify gaps and track your mastery progress.',
    features: ['Instant Feedback', 'Gap Analysis', 'Practice Exams', 'Performance Analytics'],
    icon: Zap,
  },
];

export const TRUST_STATS: Stat[] = [
  { value: '450k+', label: 'Hours of Mastery Delivered' },
  { value: '98%', label: 'University Acceptance Rate' },
  { value: '4.9/5', label: 'Average Mentor Rating' },
];

export const RESOURCES: ResourceItem[] = [
  {
    title: 'SAT vs ACT: Making the Strategic Choice',
    category: 'Test Prep',
    readTime: '5 min read',
    imageUrl: satImage,
  },
  {
    title: 'Mastering Calculus: The Chain Rule Demystified',
    category: 'Mathematics',
    readTime: '8 min read',
    imageUrl: calculusImage,
  },
  {
    title: 'Effective Habits for Remote Learning',
    category: 'Study Skills',
    readTime: '4 min read',
    imageUrl: learningImage,
  },
];

export const GRADES = [
  'Elementary School (K-5)',
  'Middle School (6-8)',
  'High School (9-12)',
  'College / University',
  'Adult Learner'
];

export const SUBJECTS = [
  'Mathematics',
  'English & Language Arts',
  'Science (Physics, Chem, Bio)',
  'Test Prep (SAT, ACT, LSAT)',
  'Foreign Languages',
  'Coding & Computer Science'
];