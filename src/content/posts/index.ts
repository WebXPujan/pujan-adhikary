import type { ComponentType } from "react";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  date?: string;
  draft?: boolean;
  cover?: string;
}

interface PostModule {
  metadata: BlogPost;
  default: ComponentType;
}

const modules = import.meta.glob<PostModule>("./*.tsx", { eager: true });

export const posts = Object.values(modules).map(({ metadata, default: Content }) => ({
  ...metadata,
  Content,
})).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
