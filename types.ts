
export interface RevenueStream {
  id: string;
  name: string;
  description?: string;
  value: number;
}

export interface CostItem {
  id: string;
  name: string;
  description?: string;
  value: number;
}

export interface YearlyFinancials {
  year: number;
  yearLabel: string;
  revenues: {
    feTicketSales: RevenueStream;
    feSponsorship: RevenueStream;
    annualConcert: RevenueStream; // NEW: Independent Concert Revenue
    academy: RevenueStream;
    vvipTrip: RevenueStream;
    merchandise: RevenueStream;
    techSummit: RevenueStream; 
    eVillage: RevenueStream;   
  };
  cogs: {
    feLicense: CostItem;
    domeRent: CostItem;
    concertCost: CostItem; // NEW: Artist & Production Cost for Concerts
    eventOps: CostItem;    
    academyOps: CostItem;
    vvipOps: CostItem;
    merchandiseCost: CostItem;
  };
  opex: {
    marketing: CostItem;
    salaries: CostItem;
    adminAndLegal: CostItem;
    financialCosts: CostItem;
  };
}

export interface FinancialMetrics {
  totalRevenue: number;
  totalCOGS: number;
  grossProfit: number;
  totalOpEx: number;
  netIncome: number;
  netMargin: number;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description: string;
  type: 'Race' | 'Concert'; // NEW: Distinguish ticket types
}

export interface YearlyTicketStrategy {
  year: number;
  tickets: TicketType[];
}

export interface SponsorshipTier {
  id: string;
  name: string;
  price: number; // Unit price per sponsor
  quantity: number; // Number of sponsors
  description: string;
  category: 'Title' | 'Platinum' | 'Gold' | 'Silver' | 'Gov';
}

export interface YearlySponsorshipStrategy {
  year: number;
  tiers: SponsorshipTier[];
}

export type FinancialData = YearlyFinancials[];
export type TicketData = YearlyTicketStrategy[];
export type SponsorshipData = YearlySponsorshipStrategy[];
