/**
 * Shared domain types for the portfolio application.
 * All data shapes used across sections are defined here for single-source-of-truth typing.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  /** Display label shown in the UI */
  label: string;
  /** Icon component name (Lucide) or brand icon key */
  icon: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  /** Highlights rendered as bullet points */
  bullets: string[];
  /** Optional tags for tech used */
  tags?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  tags: string[];
  /** Optional URL; if absent the card shows no external link */
  url?: string;
  /** Accent color class for the card header stripe */
  accent?: 'brand' | 'accent' | 'purple' | 'cyan';
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduation: string;
  coursework: string[];
  certifications?: string[];
}
