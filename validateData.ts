import { INITIAL_DATA, INITIAL_TICKET_DATA, INITIAL_SPONSORSHIP_DATA } from './constants.js';

let hasMismatch = false;

INITIAL_DATA.forEach((yearData, index) => {
  const yearIdx = index; // 0 for 2026, 1 for 2027, etc.
  console.log(`\n================ Validating Year ${yearData.year} ================`);
  
  // 1. Validate Ticket Sales
  const ticketStrategy = INITIAL_TICKET_DATA.find(t => t.year === yearIdx);
  if (ticketStrategy) {
    const raceTickets = ticketStrategy.tickets.filter(t => t.type === 'Race');
    const concertTickets = ticketStrategy.tickets.filter(t => t.type === 'Concert');
    
    const calcRaceRev = raceTickets.reduce((sum, t) => sum + (t.price * t.quantity), 0);
    const calcConcertRev = concertTickets.reduce((sum, t) => sum + (t.price * t.quantity), 0);
    
    const tableRaceRev = yearData.revenues.feTicketSales.value;
    const tableConcertRev = yearData.revenues.annualConcert.value;
    
    if (calcRaceRev !== tableRaceRev) {
      console.error(`🚨 [Mismatch] ${yearData.year} Race Ticket Sales: Calc = ${calcRaceRev}, Table = ${tableRaceRev}`);
      hasMismatch = true;
    } else {
      console.log(`✅ ${yearData.year} Race Ticket Sales matched (${tableRaceRev})`);
    }
    
    if (calcConcertRev !== tableConcertRev) {
      console.error(`🚨 [Mismatch] ${yearData.year} Concert Ticket Sales: Calc = ${calcConcertRev}, Table = ${tableConcertRev}`);
      hasMismatch = true;
    } else {
      console.log(`✅ ${yearData.year} Concert Ticket Sales matched (${tableConcertRev})`);
    }
  }
  
  // 2. Validate Sponsorship
  const sponsorStrategy = INITIAL_SPONSORSHIP_DATA.find(s => s.year === yearIdx);
  if (sponsorStrategy) {
    const calcSponsorRev = sponsorStrategy.tiers.reduce((sum, s) => sum + (s.price * s.quantity), 0);
    const tableSponsorRev = yearData.revenues.feSponsorship.value;
    
    if (calcSponsorRev !== tableSponsorRev) {
      console.error(`🚨 [Mismatch] ${yearData.year} Sponsorship: Calc = ${calcSponsorRev}, Table = ${tableSponsorRev}`);
      hasMismatch = true;
    } else {
      console.log(`✅ ${yearData.year} Sponsorship matched (${tableSponsorRev})`);
    }
  }
});

if (hasMismatch) {
  console.log('\n❌ Validation Failed: There are data mismatches.');
  process.exit(1);
} else {
  console.log('\n✅ All ticket and sponsorship data perfectly matches the P&L table!');
}
