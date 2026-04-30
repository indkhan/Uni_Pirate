export type RecognitionStatus = 'H+' | 'H' | 'H-' | 'UNCLEAR';
export type ActionKind = 'aps' | 'kolleg' | 'apply' | 'manual';

export interface ActionLink {
  label: string;
  href: string;
  kind: ActionKind;
}

export interface RecognitionRule {
  country: string;
  qualificationType: string;
  status: RecognitionStatus;
  headline: string;
  explanation: string;
  nextSteps: string[];
  actionLinks: ActionLink[];
}

export interface University {
  id: string;
  name: string;
  short: string;
  city: string;
  state: string;
  portalType: string;
  generalDeadlines: string;
  semesterContribution: string;
  blurb: string;
}

export interface Course {
  id: string;
  universityId: string;
  name: string;
  degree: string;
  semester: string;
  language: string;
  ncFree: boolean;
  ncValue: string | null;
  admissionRequirements: string;
  languageRequirements: string;
  courseStructure: string;
  howToApply: string;
  applicationDeadline: string;
  keywords: string[];
  applyUrl: string;
  summary: string;
}

export interface Profile {
  country: string;
  qualification: string;
  grade: string;
  gradingScale: string;
  languageCert: string;
  languageScore: string;
  prefLanguage: string;
}

export type Route = 'landing' | 'onboarding' | 'result' | 'finder';
