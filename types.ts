export interface CaseStudy {
  id: number;
  title: string;
  category: string;
  objective: string;
  strategy: string;
  tools: string[];
  results: {
    roas: string;
    ctr: string;
    conversionRate: string;
    engagement: string;
  };
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  imageUrl: string;
  metric: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
}