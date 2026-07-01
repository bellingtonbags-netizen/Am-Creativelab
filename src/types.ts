export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeUrl: string;
  afterUrl: string;
  createdAt: number;
}

export interface CloudinaryConfig {
  cloudName: string;
  uploadPreset: string;
}
