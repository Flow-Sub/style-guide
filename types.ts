export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  eligibility: string;
}

export interface NavItem {
  label: string;
  href: string;
  isButton?: boolean;
}

export const COURSE_DATA: Course[] = [
  { id: 'A', title: 'Personal Branding & Image', description: 'Craft a professional identity that stands out. Learn self-presentation and digital footprint management.', duration: '4 Weeks', eligibility: 'Open to all' },
  { id: 'B', title: 'Effective Communication', description: 'Master the art of verbal and non-verbal communication to convey your ideas with clarity and confidence.', duration: '6 Weeks', eligibility: '18+ Years' },
  { id: 'C', title: 'Leadership Essentials', description: 'Develop core leadership skills to inspire teams and manage projects effectively.', duration: '8 Weeks', eligibility: 'Undergraduates' },
  { id: 'D', title: 'Emotional Intelligence', description: 'Understand and manage your emotions and those of others to build stronger professional relationships.', duration: '4 Weeks', eligibility: 'Open to all' },
  { id: 'E', title: 'Corporate Etiquette', description: 'Navigate the corporate world with grace. Learn dining, email, and meeting protocols.', duration: '3 Weeks', eligibility: 'Job Seekers' },
  { id: 'F', title: 'Public Speaking Mastery', description: 'Overcome stage fright and deliver compelling presentations to audiences of any size.', duration: '8 Weeks', eligibility: 'Open to all' },
  { id: 'G', title: 'Critical Thinking', description: 'Sharpen your analytical skills to solve complex problems and make informed decisions.', duration: '5 Weeks', eligibility: 'Students & Pros' },
  { id: 'H', title: 'Time Management', description: 'Optimize your productivity by mastering prioritization and workflow strategies.', duration: '2 Weeks', eligibility: 'Open to all' },
  { id: 'I', title: 'Conflict Resolution', description: 'Learn constructive ways to handle disputes and foster a positive collaborative environment.', duration: '4 Weeks', eligibility: 'Managers/Leads' },
];