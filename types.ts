export type Category = 'ALL' | 'RESIDENCIAL' | 'COMERCIAL' | 'INTERIORISMO' | 'ESCENOGRAFIA';

export interface Project {
  id: string;
  title: string;
  category: Category;
  location: string;
  year: string;
  description: string;
  imageUrl: string;
  gallery: string[];
}

export type Page = 'HOME' | 'STUDIO' | 'PROJECTS' | 'RENDER_SERVICE' | 'CONTACT' | 'QUOTE';

export interface NavItem {
  label: string;
  page: Page;
  subItems?: { label: string; filter?: Category }[];
}