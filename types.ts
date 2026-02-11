import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceTier {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  popular?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ResourceItem {
  title: string;
  category: string;
  readTime: string;
  imageUrl: string;
}

export enum FormStep {
  GRADE = 0,
  SUBJECT = 1,
  CONTACT = 2
}

export interface FormData {
  grade: string;
  subject: string;
  name: string;
  email: string;
  phone: string;
}