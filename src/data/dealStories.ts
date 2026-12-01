// "From Our Deals" boxes shown near the end of some Insights articles, keyed by article slug.
// Rule: every fact and every "we" statement here must already appear in the linked case study (src/data/caseStudies.ts).
// If a case study changes, update its box too. Do not add details from memory.

export type DealStory = {
	caseSlug: string;
	heading: string;
	text: string;
};

export const dealStories: Record<string, DealStory> = {
	'how-to-sell-an-apartment-building-in-los-angeles-step-by-step': {
		caseSlug: '1513-arlington-ave-arlington-heights-apartments',
		heading: '12 offers, and the buyer took on two costly items',
		text: 'At 1513 Arlington Ave, a 9-unit building in Arlington Heights, our seller did not want to fund new electrical sub-panels or the SB 721 balcony inspection before closing. We hosted an open house, and the listing drew offers from 12 buyers. In negotiating the counteroffers, we made sure every buyer in contention agreed to take on both items after the close of escrow. The building sold for $1,400,000, and our seller completed a 1031 exchange.',
	},
	'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles': {
		caseSlug: '236-s-bonnie-brae-st-westlake-apartments',
		heading: 'A 65-unit building sold off-market',
		text: '236 S Bonnie Brae St, a 65-unit building in Westlake, had deferred maintenance and rents well under market, both concerns for buyers. We brought in a repeat buyer from an earlier, comparable transaction, one with proven capacity and speed. That let us present the property confidentially off-market, and the sale closed smoothly.',
	},
	'how-to-choose-a-multifamily-broker-in-los-angeles': {
		caseSlug: '11642-kiowa-ave-brentwood-apartments',
		heading: 'A new approach after nearly a year on the market',
		text: '11642 Kiowa Ave, a 9-unit rent-controlled building in Brentwood, had sat on the market for nearly a year before we became the second brokerage to take it on. We contacted earlier buyers nearby and in comparable neighborhoods and worked with buyer brokers, which produced multiple offers. We found the buyer in our own client network in two weeks, and escrow closed within two weeks of going under contract.',
	},
	'should-i-sell-my-la-apartment-building': {
		caseSlug: '1201-s-orange-grove-ave-mid-wilshire-apartments',
		heading: 'Needed repairs, sold at full asking price',
		text: '1201 S Orange Grove Ave, a 5-unit rent-controlled building in Mid-Wilshire, had structural deferred maintenance, minimal parking and rents well under market. We positioned it as a value-add opportunity, which brought multiple offers and helped the seller keep negotiating leverage. It sold at full asking price.',
	},
	'selling-a-fourplex-or-small-apartment-building-in-los-angeles': {
		caseSlug: '941-normandie-ave-east-hollywood-apartments',
		heading: 'Going straight to likely buyers',
		text: '941 N Normandie Ave, a 7-unit East Hollywood building without rent control, was on a busy street, needed extensive work and had rents about 45% below market. We went directly to buyers who had bought comparable buildings within two miles in the prior two years. That brought multiple competing offers in the first week, and the buyer closed quickly at 97% of list price.',
	},
	'how-to-value-an-apartment-building-in-los-angeles': {
		caseSlug: '3148-james-m-wood-blvd-koreatown-apartments',
		heading: 'One building, two kinds of buyers',
		text: '3148 James M Wood Blvd, an 8-unit rent-controlled building in Koreatown, had significant deferred maintenance and rents well below market. We positioned it as both a development prospect and a value-add investment. Competing bids arrived in the first week of marketing, and it sold for $100,000 over list price.',
	},
	'capital-gains-depreciation-recapture-selling-la-apartment-building': {
		caseSlug: 'the-burlington-portfolio-westlake-apartments',
		heading: 'Replacement properties lined up before the sale closed',
		text: 'The seller of the Burlington Portfolio, three Westlake buildings with 192 units, wanted to complete a 1031 exchange and move capital to Texas. We started the search early, coordinated with brokers in Austin and joined the client on property tours. Two off-market properties, in Austin and San Antonio, were under contract before the Los Angeles sale closed.',
	},
};
