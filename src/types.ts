export type Page = 'home' | 'solutions' | 'services' | 'industries' | 'about' | 'careers' | 'blog' | 'contact';

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  iconName: string;
  techKeywords: string[];
  imageUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Infrastructure' | 'Cloud' | 'Networking' | 'Security' | 'Managed';
  description: string;
  details: string[];
  iconName: string;
  platforms: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  challengesSolved: string[];
  iconName: string;
  statsText: string;
  useCase: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  readTime: string;
  tags: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  department: 'Engineering' | 'Operations' | 'Sales' | 'Management';
  location: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  salary: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  stats: string;
  technologies: string[];
}
