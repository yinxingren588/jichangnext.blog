import brandsData from "@/data/brands.json";

export interface BrandPlan {
  name: string;
  traffic: string;
  price: string;
  discount: string;
  devices: string;
  highlights: string;
}

export interface BrandEntry {
  id: string;
  rank: number;
  name: string;
  url: string;
  badge: string;
  category: string;
  featured: boolean;
  rating: string;
  sla: string;
  speed: string;
  lineBadge: string;
  lineArch: string;
  traffic: string;
  price: string;
  deal: string;
  advantages: string[];
  unlockTags: string[];
  protocols: string[];
  plans: BrandPlan[];
}

export const BRANDS: BrandEntry[] = brandsData as BrandEntry[];
export const TOP_PICKS: BrandEntry[] = BRANDS.filter((b) => b.featured);
