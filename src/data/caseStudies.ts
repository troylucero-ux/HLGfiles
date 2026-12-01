// Source: highlightreg.com/project/* (re-fetched 2026-08-20), rewritten for SEO.
// `dealType` tags drive the Case Studies filter (1031 / value-add / trust-probate / family-legacy).

export type CaseStudy = {
	slug: string;
	title: string;
	location: string;
	submarket: string | null;
	summary: string;
	dealType: ('1031' | 'value-add' | 'trust-probate' | 'family-legacy' | 'buyer-rep')[];
	opportunity: string;
	solution: string;
	results: string;
	closingSlug?: string;
	images?: string[];
	// A later, separate transaction on the same building; shown after the results and mirrored into the FAQ.
	addendum?: { heading: string; text: string; faqQuestion: string; faqAnswer: string };
};

export const caseStudies: CaseStudy[] = [
	{
		slug: 'the-burlington-portfolio-westlake-apartments',
		title: 'The Burlington Portfolio',
		location: 'Westlake/MacArthur Park, Los Angeles, CA',
		submarket: 'westlake',
		summary: 'A 192-unit, three-building Westlake portfolio sold under new statewide rent control, exchanged into two Texas multifamily assets across state lines.',
		dealType: ['1031'],
		opportunity:
			'Built in 1989, the Burlington Portfolio consisted of three multifamily buildings totaling 192 units in the Westlake/MacArthur Park submarket of Los Angeles. The property carried real upside, but the sale was complicated by a publicized tenant strike and California’s newly enacted statewide rent control law (AB 1482), which took effect just days before the transaction closed. The seller wanted to complete a 1031 exchange while moving investment capital out of California and into Texas.',
		solution:
			'To meet the seller’s exchange timeline, our Los Angeles team coordinated directly with brokers in Austin, accompanying the client on property tours and introducing them to regional specialists. By starting the exchange search early and drawing on cross-country relationships, we sourced two off-market multifamily opportunities in Austin and San Antonio. Both assets went under contract before the Burlington Portfolio closed in Los Angeles, protecting the seller from any risk of missing IRS 1031 deadlines.',
		results:
			'The Burlington Portfolio sold at an aggressive price, allowing the seller to exchange into two Texas properties with stronger income profiles. Both replacement properties closed smoothly, delivering a meaningful increase in net operating income over the original Los Angeles portfolio.',
		closingSlug: '131-171-s-burlington-ave-los-angeles-ca-90057',
		images: ['/images/listings/131-171-s-burlington-ave-los-angeles-ca-90057/the-burlington-portfolio-los-angeles-ca-1.webp'],
	},
	{
		slug: '941-normandie-ave-east-hollywood-apartments',
		title: '941 N Normandie Ave',
		location: 'East Hollywood, Los Angeles, CA',
		submarket: 'east-hollywood',
		summary: 'A 7-unit non-rent-controlled East Hollywood building with rents 45% below market drew multiple offers in its first week of marketing and sold at 97% of list.',
		dealType: ['value-add'],
		opportunity:
			'941 N. Normandie Avenue was a value-add, 7-unit, non-rent-controlled apartment building in East Hollywood. Its challenges included a busy street location, extensive deferred maintenance, and rents running roughly 45% below market.',
		solution:
			'We went directly to buyers who had purchased comparable non-rent-controlled properties within a two-mile radius over the prior two years. That targeted outreach generated multiple competitive offers in the first week of marketing.',
		results: 'We procured a buyer who closed quickly at 97% of list price, with both sides satisfied by the pace and terms of the transaction.',
		closingSlug: '941-n-normandie-ave-los-angeles-ca-90029',
		images: ['/images/listings/941-n-normandie-ave-los-angeles-ca-90029/941-n-normandie-ave-los-angeles-ca.webp'],
	},
	{
		slug: '925-n-san-vicente-blvd-west-hollywood-apartments',
		title: '925 N San Vicente Blvd',
		location: 'West Hollywood, CA',
		submarket: 'west-hollywood',
		summary: 'A rent-controlled 9-unit West Hollywood building facing seismic retrofit requirements went under contract in under a week.',
		dealType: ['value-add'],
		opportunity:
			'925 N. San Vicente Blvd. was a 9-unit, value-add, rent-controlled apartment building in West Hollywood. Built in 1963, units were priced roughly 60% below market. The sale was complicated by deferred maintenance, a mandatory seismic retrofit, and needed capital upgrades.',
		solution:
			'We reached out directly to previous buyers in the area and qualified prospects who had shown interest in comparable properties, engaging both principals and buyer-side brokers to generate multiple competitive offers.',
		results: 'We procured a highly qualified buyer and went under contract in less than a week, with both parties satisfied by the efficient process and terms.',
		closingSlug: '925-n-san-vicente-blvd-west-hollywood-ca-90069',
		images: ['/images/listings/925-n-san-vicente-blvd-west-hollywood-ca-90069/925-n-san-vicente-blvd-west-hollywood-ca.webp'],
	},
	{
		slug: '6938-coldwater-canyon-ave-north-hollywood-apartments',
		title: '6938 Coldwater Canyon Ave',
		location: 'North Hollywood, CA',
		submarket: 'north-hollywood',
		summary: 'A soft-story, rent-controlled North Hollywood building drew over 15 offers in its first week and closed above asking.',
		dealType: ['value-add'],
		opportunity:
			'6938 Coldwater Canyon is a value-add, rent-controlled apartment building in North Hollywood built in 1964, with 4 one-bedroom and 6 two-bedroom units. The building carried significant deferred maintenance, a soft-story retrofit requirement, and rents roughly 50% under market.',
		solution:
			'We ran a multi-channel marketing campaign across the major real estate sales platforms plus targeted email outreach, and personally contacted buyers who had purchased in the surrounding two-mile radius within the previous two years.',
		results: 'The campaign generated over 15 offers in the first week, and the property closed $5,000 above asking despite its deferred maintenance.',
		closingSlug: '6938-coldwater-canyon-north-hollywood-ca-91605',
	},
	{
		slug: '467-s-bonnie-brae-st-westlake-apartments',
		title: '467 S Bonnie Brae St',
		location: 'Westlake/MacArthur Park, Los Angeles, CA',
		submarket: 'westlake',
		summary: 'An 18-unit non-rent-controlled Westlake asset with elevated operating costs drew multiple offers within a week.',
		dealType: ['value-add'],
		opportunity:
			'467 S. Bonnie Brae St. is a value-add, non-rent-controlled, 18-unit apartment building built in 1991 in the Westlake/MacArthur Park area. The challenge was marketing the asset competitively despite significant deferred maintenance and elevated operating costs.',
		solution:
			'A focused marketing push generated multiple offers within seven days. We worked closely with the seller to evaluate every offer and identify the strongest buyer.',
		results:
			'The winning buyer had substantial local multifamily ownership and operating experience, with a clear understanding of rehab costs and expense remediation, which made for an expedited, seamless close.',
		closingSlug: '467-s-bonnie-brae-st-los-angeles-ca-90057',
	},
	{
		slug: '3148-james-m-wood-blvd-koreatown-apartments',
		title: '3148 James M Wood Blvd',
		location: 'Koreatown, Los Angeles, CA',
		submarket: 'koreatown',
		summary: 'An 8-unit Koreatown building marketed to both developers and value-add buyers closed $100,000 over list.',
		dealType: ['value-add'],
		opportunity:
			'3148 James M. Wood Boulevard was a value-add, 8-unit, rent-controlled apartment building in the heart of Koreatown, with significant deferred maintenance and rents well below market.',
		solution:
			'We positioned the property with dual appeal, as both a development prospect and a value-add investment, which generated competitive bids within the first week of marketing.',
		results: 'The property sold $100,000 over list price, with both sides satisfied by the speed of the close and the negotiated terms.',
		closingSlug: '3148-james-m-wood-blvd-los-angeles-ca-90006',
	},
	{
		slug: '2429-cheremoya-ave-beachwood-canyon-apartments',
		title: '2429 Cheremoya Ave',
		location: 'Beachwood Canyon, Hollywood Hills, CA',
		submarket: null,
		summary: 'A stabilized 7-unit Beachwood Canyon building that had stalled with another brokerage sold above its prior list price.',
		dealType: ['value-add'],
		opportunity:
			'2429 Cheremoya Ave is a 7-unit, stabilized, rent-controlled apartment building in the Beachwood Canyon area of the Hollywood Hills. Built in 1962, it had already been listed with another brokerage and was priced roughly 15% under market, needing renewed marketing momentum.',
		solution:
			'We contacted every buyer who had purchased in the immediate area, along with sellers in the target price range, and worked with buyer-side brokers to generate multiple competitive offers.',
		results: 'The property closed above the previous brokerage’s list price, with both parties satisfied by the streamlined process and terms.',
		closingSlug: '2429-cheremoya-ave-los-angeles-ca-90068',
	},
	{
		slug: '140-westmoreland-ave-koreatown-apartments',
		title: '140 S Westmoreland Ave',
		location: 'Virgil / Downtown-adjacent, Los Angeles, CA',
		submarket: 'koreatown',
		summary: 'Buyer representation on a core-plus Koreatown-area asset in an up-and-coming submarket, secured through early access and market insight.',
		dealType: ['buyer-rep'],
		opportunity:
			'140 S Westmoreland Avenue was an opportunity to represent a buyer on a non-rent-controlled, core-plus asset in the up-and-coming Virgil neighborhood near Downtown LA. Roughly half the units were already upgraded, while the rest offered renovation upside as rents in the area continued to climb.',
		solution:
			'We leveraged our standing with all parties involved to secure our client early access for preliminary evaluation, then used that information advantage to submit an offer that outperformed competing bids.',
		results: 'Our market relationships, industry standing, and persistence secured the acquisition for our client.',
		closingSlug: '140-s-westmoreland-ave-los-angeles-ca-90004',
	},
	{
		slug: '11667-goshen-ave-brentwood-apartments',
		title: '11667 Goshen Ave',
		location: 'Brentwood, Los Angeles, CA',
		submarket: 'brentwood',
		summary: 'A 35%-under-market Brentwood value-add asset closed escrow just three weeks after going under contract.',
		dealType: ['value-add'],
		opportunity:
			'11667 Goshen is a 10-unit, value-add, rent-controlled apartment building in Brentwood, one of West LA’s most prestigious neighborhoods. Built in 1961, it was priced roughly 35% under market, with deferred maintenance and no modern unit upgrades limiting achievable pricing.',
		solution:
			'We contacted prior buyers in the immediate area, plus interested parties from a neighboring listing at 11642 Kiowa Ave, running a dual-channel campaign to both principals and buyer brokers.',
		results: 'The transaction generated multiple competitive offers and closed escrow just three weeks after going under contract.',
		closingSlug: '11667-goshen-ave-los-angeles-ca-90049',
	},
	{
		slug: '11642-kiowa-ave-brentwood-apartments',
		title: '11642 Kiowa Ave',
		location: 'Brentwood, Los Angeles, CA',
		submarket: 'brentwood',
		summary: 'A Brentwood asset that sat stale on the market for nearly a year found a buyer within our own network in two weeks, then closed escrow within two weeks of going under contract.',
		dealType: ['value-add'],
		opportunity:
			'11642 Kiowa was an opportunity to be the second brokerage to sell a 9-unit, value-add, rent-controlled apartment building in Brentwood. Built in 1967, rents ran roughly a third below market, and the property had sat on the market for nearly a year without traction, needing fresh positioning.',
		solution:
			'We contacted previous buyers in the immediate vicinity and in comparable prestigious neighborhoods, coordinating with buyer brokers to generate multiple competitive offers. A prospect from our own client network who had previously shown interest in our listings emerged as the buyer.',
		results: 'We procured the buyer in two weeks and closed escrow within two weeks of going under contract, with both parties satisfied by the efficient process.',
		closingSlug: '11642-kiowa-ave-los-angeles-ca-90049',
		images: ['/images/listings/11642-kiowa-ave-los-angeles-ca-90049/11642-kiowa-ave-los-angeles-ca.webp'],
	},
	{
		slug: '1201-s-orange-grove-ave-mid-wilshire-apartments',
		title: '1201 S Orange Grove Ave',
		location: 'Mid-Wilshire, Los Angeles, CA',
		submarket: 'mid-wilshire',
		summary: 'A 5-unit Mid-Wilshire building with structural issues and low parking sold at full price on an accelerated timeline.',
		dealType: ['value-add', 'family-legacy'],
		opportunity:
			'1201 S. Orange Grove Avenue was a value-add, 5-unit, rent-controlled apartment building in the prime Mid-Wilshire area, facing structural deferred maintenance, minimal parking, and rents well under market.',
		solution:
			'We repositioned the property as a value-add opportunity rather than emphasizing its current limitations, generating strong buyer interest and multiple offers that preserved the seller’s negotiating leverage.',
		results: 'The property sold at full asking price on an accelerated timeline, with both sides satisfied by the process and terms.',
		closingSlug: '1201-s-orange-grove-ave-los-angeles-ca-90019',
	},
	{
		slug: '236-s-bonnie-brae-st-westlake-apartments',
		title: '236 S Bonnie Brae St',
		location: 'Westlake/MacArthur Park, Los Angeles, CA',
		submarket: 'westlake',
		summary: 'A large, off-market sale of a 65-unit Westlake building leveraged a proven repeat buyer to move past deferred-maintenance objections.',
		dealType: ['value-add'],
		opportunity:
			'236 S Bonnie Brae St. is a value-add, non-rent-controlled, 65-unit apartment building built in 1989 in Westlake/MacArthur Park. The challenge was marketing a large property off-market while addressing buyer concerns about deferred maintenance and rents well under current market rates.',
		solution:
			'We brought in a repeat buyer from a previous, comparable transaction, one with proven capacity and speed, allowing us to present the property confidentially off-market and move past the objections that typically slow large multifamily sales.',
		results: 'The off-market strategy connected the owner with a highly qualified buyer, and the transaction closed smoothly and efficiently.',
		closingSlug: '236-s-bonnie-brae-st-los-angeles-ca-90057',
		images: ['/images/listings/236-s-bonnie-brae-st-los-angeles-ca-90057/236-s-bonnie-brae-st-los-angeles-ca.webp'],
	},
	{
		slug: '453-s-gramercy-pl-koreatown-apartments',
		title: '453 S Gramercy Pl',
		location: 'Western Koreatown / Hancock Park, Los Angeles, CA',
		submarket: 'koreatown',
		summary: 'A 14-unit Koreatown building, rents about 80% below market, sold off-market in January 2017 with us on both sides. We sold it again in 2020 for the seller.',
		dealType: ['value-add'],
		opportunity:
			'453 S. Gramercy Place is a value-add, rent-controlled, 14-unit apartment building built in 1966 in Western Koreatown/Hancock Park. Most tenants were long-term occupants paying rents about 80% below market, complicating a sale at full value.',
		solution:
			'We represented both the buyer and the seller in this January 2017 sale. We identified an off-market buyer with proven expertise acquiring below-market rental properties with established tenants, enabling a direct transaction.',
		results: 'The building sold for $2,200,000 in January 2017. The sale closed smoothly and quickly. The buyer agreed to assume the soft-story retrofit requirement, a key win for the seller given the complexity involved.',
		closingSlug: '453-s-gramercy-pl-los-angeles-ca-90020-2017',
		addendum: {
			heading: 'The Second Sale, in 2020',
			text: 'We later sold 453 S Gramercy Pl a second time, in a separate transaction in 2020. This time we represented only the seller, and the buyer was represented by another broker. By then most of the units had been fully renovated and the seismic retrofit was complete, so the building suited investors looking for a stabilized asset. We held multiple tours for individual investors and brokers, and the building sold for $4,050,000. See the [2020 closed sale record](/closed-sales/453-s-gramercy-pl-los-angeles-ca-90020/).',
			faqQuestion: 'Did Highlight sell 453 S Gramercy Pl more than once?',
			faqAnswer: 'Yes, in two separate transactions. In January 2017 we represented both the buyer and the seller, and the building sold for $2,200,000. In 2020 we represented only the seller, and it sold for $4,050,000 after most of the units were renovated and the seismic retrofit was completed.',
		},
		images: ['/images/listings/453-s-gramercy-pl-los-angeles-ca-90020/453-s-gramercy-pl-los-angeles-ca.webp'],
	},
	{
		slug: '5455-inglewood-blvd-culver-city-apartments',
		title: '5455 Inglewood Blvd',
		location: 'Culver City, CA (Playa Vista-adjacent)',
		submarket: null,
		summary: 'Buyer representation on an off-market, newly built 13-unit Culver City asset near Silicon Beach, closed with certainty via a pre-close lease-up.',
		dealType: ['buyer-rep'],
		opportunity:
			'5455 Inglewood Boulevard was an opportunity to represent a buyer on an off-market, brand-new 13-unit apartment building directly adjacent to Playa Vista. Completed in 2017, the asset was underleased 15–20% below market, in a neighborhood benefiting from nearby Silicon Beach tech employers.',
		solution:
			'We used our relationships and market knowledge to secure early access to this off-market opportunity, working directly with the seller and his partners ahead of any broader market exposure.',
		results:
			'We negotiated favorable pricing while leasing 11 of the 12 market-rate units before closing, demonstrating our buyer’s financial strength and ability to close with certainty, which won the seller’s confidence over other offers.',
		closingSlug: '5455-inglewood-blvd-culver-city-ca-90230',
		images: ['/images/listings/5455-inglewood-blvd-culver-city-ca-90230/5455-inglewood-blvd-culver-city-ca.webp'],
	},
	{
		slug: '1513-arlington-ave-arlington-heights-apartments',
		title: '1513 Arlington Ave',
		location: 'Arlington Heights, Los Angeles, CA',
		submarket: null,
		summary: 'Dual representation on a 9-unit Arlington Heights building drew 12 offers and moved deferred electrical and balcony work to the buyer for our seller’s 1031.',
		dealType: ['1031', 'value-add'],
		opportunity:
			'1513 Arlington Ave is a 9-unit apartment building in Arlington Heights. We generally advise our sellers against spending money on their property before a sale, since sellers historically see little return on that investment from buyers. Investors targeting RSO buildings, especially ones with below-market tenants and deferred maintenance, typically bring their own value-add plan and the experience to bring a property up to market more cost effectively than a seller can. Following that approach, our selling client did not want to fund two costly items before close: replacing the property’s Federal Pacific electrical sub-panels, which insurers are increasingly requiring owners to replace, and completing the SB 721 inspection of its two exterior balconies, a state-mandated safety inspection of balconies, decks, stairways, and walkways on multifamily buildings with three or more units.',
		solution:
			'We hosted an open house so brokers, their clients, and buyers from our own database could walk the vacant units and see the opportunity firsthand. The listing drew offers from 12 individual buyers. In negotiating the counter offers, we made sure every buyer in contention agreed to take on both the electrical sub-panel replacement and the SB 721 inspection after close of escrow, keeping those costs off our seller’s side of the ledger. The winning buyer came from our own database, a seasoned investor experienced operating RSO buildings across LA. We coordinated closely with our seller’s 1031 exchange team throughout escrow.',
		results:
			'The property sold for $1,400,000 with the buyer contractually responsible for the electrical sub-panel replacement and SB 721 inspection. Our seller successfully completed his 1031 exchange.',
		closingSlug: '1513-arlington-ave-los-angeles-ca-90019',
		images: ['/images/listings/1513-arlington-ave-los-angeles-ca-90019/1513-arlington-ave.webp'],
	},
	{
		slug: '4412-4414-lockwood-ave-east-hollywood-apartments',
		title: '4412-4414 Lockwood Ave',
		location: 'East Hollywood (Virgil Village), Los Angeles, CA',
		submarket: 'east-hollywood',
		summary: 'A seven-unit East Hollywood property, owned by one family since the 1960s, sold for $1,050,000 to a seasoned investor planning to renovate and update it.',
		dealType: ['family-legacy', 'value-add'],
		opportunity:
			'4412-4414 Lockwood Ave combined a freestanding five-bedroom house (built 1946) and a six-unit, all one-bedroom apartment building (built 1960) on a single 9,299 SF lot in Virgil Village, four blocks from Sunset Junction. The family had owned it since the 1960s. The property needed significant deferred maintenance, so it called for a seasoned investor and a seasoned broker who understood the value of owning a well-located asset, and who could capitalize on the upside by renovating units and updating the property.',
		solution:
			'We represented the sellers and marketed the property to a broad group of investors. About half of the offers came from our own investor database, and the rest came from other brokers. We weighed each offer on more than the price: the reputation and experience of the buyer and the buyer’s broker, a broker we had closed transactions with before and enjoyed working with. That track record is what made us comfortable putting the winning buyer under contract.',
		results:
			'The property sold on November 16, 2026 for $1,050,000, or $150,000 per unit. In a market where deals often fall out of escrow, we kept the process moving and worked through the challenges together to get this one to the finish line. The buyer is positioned to renovate, update and capitalize on the property’s upside.',
		closingSlug: '4412-4414-lockwood-ave-los-angeles-ca-90029',
		images: ['/images/listings/4412-4414-lockwood-ave-los-angeles-ca-90029/4412-4414-lockwood-ave-los-angeles-ca.webp'],
	},
];
