export type Profile = {
  name: string;
  location: string;
  degree: string;
  certification: string;
  email: string;
  github: string;
  linkedin: string | null;
};

export type FocusArea = {
  id: string;
  title: string;
  hint: string;
  tools: readonly string[];
};

export type ProjectCategory = "web" | "data" | "forensik";

export type Project = {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  context: string;
  work: string;
  tools: readonly string[];
  repository?: string;
};
