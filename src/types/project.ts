export interface GalleryItem {
  src: string;
  alt: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  label: string;
  link: string;
  githubLink?: string;
  role: string;
  since: string;
  summary: string;
  stack: string[];
  story: { title: string; text: string }[];
  gallery: GalleryItem[];
}
