
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatCompactNumber = (number: number) => {
  // Changed to en-US to get "1M", "30K" style which is much shorter than "100萬"
  return Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(number);
};

export const calculateMetrics = (yearData: import('../types').YearlyFinancials): import('../types').FinancialMetrics => {
  const totalRevenue = Object.values(yearData.revenues).reduce((sum, item) => sum + item.value, 0);
  
  // Explicitly summing COGS to ensure new fields are caught
  const totalCOGS = 
    yearData.cogs.feLicense.value +
    yearData.cogs.domeRent.value +
    yearData.cogs.concertCost.value + // Added Concert Cost
    yearData.cogs.eventOps.value +
    yearData.cogs.academyOps.value +
    yearData.cogs.vvipOps.value +
    yearData.cogs.merchandiseCost.value;

  const totalOpEx = 
    yearData.opex.marketing.value +
    yearData.opex.salaries.value +
    yearData.opex.adminAndLegal.value +
    yearData.opex.financialCosts.value;
  
  const grossProfit = totalRevenue - totalCOGS;
  const netIncome = grossProfit - totalOpEx;
  const netMargin = totalRevenue > 0 ? (netIncome / totalRevenue) * 100 : 0;

  return {
    totalRevenue,
    totalCOGS,
    grossProfit,
    totalOpEx,
    netIncome,
    netMargin
  };
};

export const calculateTicketRevenue = (tickets: import('../types').TicketType[]): number => {
  return tickets.reduce((sum, ticket) => sum + (ticket.price * ticket.quantity), 0);
};

export const calculateSponsorshipRevenue = (tiers: import('../types').SponsorshipTier[]): number => {
  return tiers.reduce((sum, tier) => sum + (tier.price * tier.quantity), 0);
};
