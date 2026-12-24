export interface SiteConfig {
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  flagship: {
    name: string;
    tagline: string;
    path: string;
  };
  ogImage?: string;
}

export interface NavItem {
  name: string;
  href: string;
  badge?: string;
  isFlagship?: boolean;
}

export type ToolCategory = 'thumbnail' | 'title' | 'money-growth';

export type ToolStatus = 'planned' | 'preview' | 'available';
/** Colour coding shared by the menu, home panels, cards and page headers (see [data-cat] in globals.css). */
export type HeroTone = 'thumbnail' | 'title' | 'money-growth' | 'publishing';

export interface ToolDefinition {
  id: string;
  title: string;
  /** Shorter <title> for search results (≤50 chars; layout adds " | Creovly"). */
  seoTitle?: string;
  slug: string;
  href: string;
  category: ToolCategory;
  categoryLabel: string;
  description: string;
  badge?: 'Popular' | 'New' | 'Free';
  status: ToolStatus;
  seoTarget: string;
  /** schema.org SoftwareApplication category; defaults to UtilitiesApplication. */
  applicationCategory?: 'UtilitiesApplication' | 'MultimediaApplication';
}

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
