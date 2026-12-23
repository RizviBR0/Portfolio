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
  stores?: { android: string; ios: string };
  role: string;
  focus?: string;
  since?: string;
  summary: string;
  stack?: string[];
  story: {
    title: string;
    text: string;
    detail?: string;
    example?: {
      caption: string;
      columns: [string, string];
      rows: [string, string][];
    };
  }[];
  gallery: GalleryItem[];
}
