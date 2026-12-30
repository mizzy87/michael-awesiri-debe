export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'services'
  | 'experience'
  | 'media'
  | 'photography'
  | 'ventures'
  | 'cv'
  | 'contact';

export type LayoutMode = 'app' | 'scroll';

export interface AppSectionMeta {
  id: SectionId;
  index: string;
  label: string;
  shortLabel: string;
  group: 'primary' | 'archive';
  inTopNav?: boolean;
}

export const APP_SECTIONS: AppSectionMeta[] = [
  { id: 'home', index: '00', label: 'Home', shortLabel: 'Home', group: 'primary', inTopNav: true },
  { id: 'about', index: '01', label: 'About', shortLabel: 'About', group: 'primary', inTopNav: true },
  { id: 'skills', index: '02', label: 'Skills', shortLabel: 'Skills', group: 'primary', inTopNav: true },
  { id: 'projects', index: '03', label: 'Projects', shortLabel: 'Projects', group: 'primary', inTopNav: true },
  { id: 'services', index: '04', label: 'Services', shortLabel: 'Services', group: 'primary', inTopNav: true },
  { id: 'experience', index: '05', label: 'Experience', shortLabel: 'Experience', group: 'primary', inTopNav: true },
  { id: 'media', index: '06', label: 'Content & Media', shortLabel: 'Media', group: 'archive' },
  { id: 'photography', index: '07', label: 'Photography', shortLabel: 'Gallery', group: 'archive' },
  { id: 'ventures', index: '08', label: 'Ventures', shortLabel: 'Ventures', group: 'archive' },
  { id: 'cv', index: '09', label: 'CV / Resume', shortLabel: 'CV', group: 'archive' },
  { id: 'contact', index: '10', label: 'Contact', shortLabel: 'Contact', group: 'primary', inTopNav: true },
];

export const MOBILE_PRIMARY_TABS: SectionId[] = [
  'home',
  'projects',
  'services',
  'cv',
  'contact',
];
