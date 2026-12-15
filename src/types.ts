export interface Project {
  slug: string;
  title: string;
  company: string;
  tags: string[];
  description: string;
  thumbnail: string;
  overview: string;
  role: string;
  deliverables: string[];
  sections: Array<{
    title: string;
    content: string;
    image?: string;
  }>;
}

export interface BlogPost {
  slug: string;
  title: string;
  tags: string[];
  date: string;
  readTime: number;
  content: string;
}

export interface SideQuest {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  overview: string;
  impact: Array<{
    value: string;
    label: string;
  }>;
  websiteUrl: string;
}

export interface Initiative {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  overview: string;
  impact: Array<{
    value: string;
    label: string;
  }>;
  websiteUrl: string;
}
