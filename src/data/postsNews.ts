// LA multifamily news articles (from the /la-news workflow), Dec 2026 and later. Kept in their own file so posts.ts stays manageable;
// posts.ts spreads these into allPosts and relatedPostSlugs. Every fact comes from a source linked in the article,
// and "what it means" paragraphs are Troy's opinion, worded as opinion. Do not publish a draft before Troy approves it.
import type { Post } from './posts';
import { RENT_EMERGENCY_SHORT } from './emergencyRentNote';

export const newsPosts: Post[] = [
	{
		slug: 'new-la-mayor-nithya-raman-what-it-means-for-apartment-owners',
		author: 'troy-lucero',
		title: 'LA Has a New Mayor: What Nithya Raman’s Term Could Mean for Apartment Owners',
		seoTitle: 'Mayor Raman: What It Means for LA Apartment Owners',
		description:
			'Nithya Raman’s term as LA mayor starts December 14, 2026. What her record and plans on rent, permits and Measure ULA could mean for apartment owners.',
		date: '2026-12-14',
		toc: true,
		takeBoxes: true,
		image: {
			src: '/images/insights/la-new-mayor-raman.webp',
			alt: 'Cover for LA apartment owners: New mayor. New rules? What could change, and what stays put.',
			width: 1200,
			height: 900,
		},
		highlights: [
			'Nithya Raman’s four-year term as mayor of Los Angeles starts Monday, December 14, 2026, [FOX 11 reports](https://www.yahoo.com/news/politics/articles/nithya-raman-la-mayoral-inauguration-153818296.html).',
			'Rent limits have not changed. City rent-stabilized (RSO) units can go up 3% through June 30, 2027.',
			'She has pledged faster permits: 60 days for projects that fit the zoning. It is a plan, not a rule yet.',
			'Measure ULA: a tax cut for some new buildings is being drafted. It’s not law yet, so plan any sale on today’s rates.',
		],
		sections: [
			{
				heading: 'What Happened',
				paragraphs: [
					'Nithya Raman beat Mayor Karen Bass in the November 3 election. She represented the 4th Council District and chaired the council’s housing committee when the City rewrote its rent control formula.',
					'Will she make life harder for apartment owners, or easier? Her record points in both directions. She has backed tighter rent limits and stronger tenant protections. She has also pushed to build more housing, speed up permits and change Measure ULA. Here is what is already law, what is only a plan, and what we think owners should watch.',
				],
			},
			{
				heading: 'Rent Control: What Is Already Law',
				paragraphs: [
					'In November 2025 the City Council voted to change the yearly increase for rent-stabilized units, [LAist reported](https://laist.com/news/housing-homelessness/los-angeles-city-rent-control-stabilization-vote-three-percent-increase-housing-landlord-tenant). The new formula is 90% of inflation, with a floor of 1% and a cap of 4%. The extra 2% for owners who pay utilities went away. Before the change, increases could reach 10% in high-inflation years for owners who covered utilities.',
					'The limit right now is 3%, through June 30, 2027. Our [RSO rent increase guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) covers the notice rules and fees.',
					'**What We Think It Means** We don’t expect the rent formula to change right away. It was just rewritten, and changing it again would take a City Council vote. The next number to watch is the limit for the year starting July 1, 2027.',
				],
			},
			{
				heading: 'Tenant Protections: More Enforcement Is Likely',
				paragraphs: [
					'Raman has proposed an Office of Tenant Protections inside the Housing Department, according to [Spectrum News](https://spectrumlocalnews.com/ca/california/housing/2026/11/17/mayor-elect-raman-housing-los-angeles-promise). It would coordinate enforcement of the renter protections the City already has and connect tenants with legal help.',
					'**What We Think It Means** The rules may not change much at first, but the follow-through could. Owners with clean records are in the best position: current rent registration, correct notices, and repairs documented with dates and photos. A buyer will ask for the same file.',
				],
			},
			{
				heading: 'Permits: A 60-Day Goal',
				paragraphs: [
					'Her housing plan calls for a permit “shot clock”: 60 days for projects that fit the zoning and 120 days for projects that need a discretionary review, Spectrum News and the [Los Angeles Business Journal](https://labusinessjournal.com/government/ramans-ideas-for-business/) report. She has said she would start in her first 100 days.',
					'**What We Think It Means** If it works, it helps owners who want to add units, such as ADUs, and it could make land and underused lots more attractive to builders. A deadline only helps if the departments have the staff to meet it. We would not build a faster approval into a budget yet. If you are weighing an ADU, start with our [ADU guide for apartment owners](/insights/adu-laws-california-apartment-building-owners-2027/).',
				],
			},
			{
				heading: 'Measure ULA: Reform Is Possible, Not Promised',
				paragraphs: [
					'In January 2026 Raman asked the council to put a 15-year Measure ULA exemption for new or substantially rehabbed multifamily, commercial and mixed-use projects on the ballot. The council didn’t move it forward. It later told the Housing Department to draft a pilot tax credit program that would lower the ULA rate for certain multifamily and mixed-use projects, [The Real Deal reported in July](https://therealdeal.com/la/2026/07/06/la-city-council-ditches-mansion-tax-ballot-measure/).',
					'On December 8, the council voted to have a five-year pilot drafted that would lower the tax on the first sale of certain new apartment buildings. It is not law yet, and existing buildings would not qualify. Our [article on the ULA pilot](/insights/measure-ula-tax-cut-new-apartments-pilot/) shows what still has to happen.',
					'The Housing Department’s estimate has the City Attorney writing the ordinance in early 2027 and a council vote in spring 2027.',
					'For most owners, nothing has changed. The tax is 4% of the full price at $5.4 million and up, and 5.5% at $10.9 million and up, on sales in the City of Los Angeles.',
					'**What We Think It Means** Her January proposal was aimed at new construction and major rehabs, so most existing apartment buildings would not have qualified. Don’t hold off on a sale just because reform might come. Run your numbers on today’s rates with our [Measure ULA calculator](/measure-ula-calculator/).',
				],
			},
			{
				heading: 'What to Do Now',
				paragraphs: [
					'Use the 3% RSO limit in your 2027 budget, and expect the July 2027 figure to fall between 1% and 4%.',
					'Get your compliance file in order: registration, notices, repairs and inspections.',
					'If a sale could land near $5.4 million or $10.9 million, look at the tax before you set a price. Our [free broker opinion of value](/broker-opinion-of-value/) shows what you could net.',
					'We will update this article when the new administration issues its first housing orders. This article is general information, not legal, tax or financial advice, and it does not endorse or oppose any official.',
				],
			},
		],
	},
	{
		slug: 'la-rents-flat-what-it-means-for-apartment-owners',
		author: 'troy-lucero',
		title: 'LA Rents Are Up Just 0.1% in a Year: What It Means for Apartment Owners',
		seoTitle: 'LA Rents Are Flat: What It Means for Apartment Owners',
		description:
			'The median rent in the City of LA is $2,073, up 0.1% in a year, Apartment List reports. What flat rents mean for renewals, vacancies and building values.',
		date: '2026-12-16',
		toc: true,
		image: {
			src: '/images/insights/la-rents-flat.webp',
			alt: 'Cover for LA apartment owners: Is the rent increase worth it? A 3% increase earns $62 a month, against $2,073 in lost rent for one empty month, based on the $2,073 median rent in the City of LA. Source: Apartment List, December 2026.',
			width: 1200,
			height: 900,
		},
		highlights: [
			'The median rent in the City of Los Angeles is $2,073, up 0.1% in the past 12 months, according to [Apartment List’s December 2026 report](https://www.apartmentlist.com/rent-report/ca/los-angeles).',
			'California rents rose 3.6% over the same time, so LA is trailing the state.',
			'One empty month costs about 8% of a year’s rent, nearly three times what a 3% increase adds in a year.',
			'We think keeping good tenants and controlling costs will matter more in 2027 than pushing rents.',
		],
		sections: [
			{
				heading: 'What the Numbers Show',
				paragraphs: [
					'Apartment List puts the median rent in the City of Los Angeles at $2,073: $1,855 for a one-bedroom and $2,365 for a two-bedroom. Rents slipped 0.3% in November and are up 0.1% over the year.',
					'The wider Los Angeles metro area did a little better. Its median is $2,204, up 0.7% in a year. Nationally, rents rose 0.5%. Across California they rose 3.6%.',
					'Other trackers measure rent differently and get different answers. Realtor.com looked at asking rents from July through September and found the City of LA down 3.3% from a year earlier, at a median of $2,708, according to a [report on Yahoo Finance](https://uk.finance.yahoo.com/news/los-angeles-rents-fall-363-104700647.html). [Zillow](https://www.zillow.com/research/november-2026-market-report/) is more upbeat: it has the wider Los Angeles metro area up 2.4% in a year, at a typical rent of $2,902. The direction depends on who is counting, but none of them shows LA keeping up with that 3.6% statewide figure.',
					'These are averages for a large area. Your street, your building and the condition of your units matter more than the average.',
				],
			},
			{
				heading: 'What It Means for Apartment Owners',
				paragraphs: [
					'**An empty unit costs more than a small increase earns.** At $2,073 a month, one empty month is $2,073. A 3% increase on the same unit adds about $62 a month, or about $746 over a year. If an increase leads a good tenant to leave and the unit sits for a month, it takes nearly three years of that increase to make up the lost rent, before any cleaning, repairs or leasing costs.',
					'**The legal limit is a ceiling, not a target.** City of LA rent-stabilized units can go up 3% through June 30, 2027, and buildings covered by AB 1482 can go up 8.7% through July 2027. If a tenant already pays close to market rent, check what similar units nearby are renting for before you send a notice.',
					'**Long-term tenants are a different case.** Many rent-stabilized units rent for well below the market. Flat market rents don’t close that gap, so the yearly increase still makes sense for many of them. In the City of LA, an RSO increase you skip can’t be added later.',
					'**Buyers will look at today’s rents.** When rents are flat, we think buyers and lenders give less credit for future growth. A clean rent roll, steady collections and controlled expenses do more for your price than a projection.',
				],
			},
			{
				heading: 'What to Do Now',
				paragraphs: [
					'Compare each unit’s rent with similar units nearby, then decide on increases one unit at a time. Our [rent increase calculator](/rent-increase-calculator/) shows what an increase adds to your income and value.',
					'Reach out to good tenants well before their lease ends.',
					'Look at the cost side. Utility bills are a good place to start, and our [utility bill guide](/insights/utility-bill-diligence-la-apartment-owners/) shows what to check.',
					'If you have a vacancy, price it to rent now instead of waiting for a higher number.',
					RENT_EMERGENCY_SHORT,
					'Want to know what your building is worth at today’s rents? Start with a [free broker opinion of value](/broker-opinion-of-value/).',
					'This article is general information, not legal, tax or financial advice.',
				],
			},
		],
	},
];

export const newsRelated: Record<string, string[]> = {
	'new-la-mayor-nithya-raman-what-it-means-for-apartment-owners': ['la-rso-rent-increase-rules-2026-apartment-owners', 'measure-ula-2026-thresholds-selling-la-apartment-building', 'sola-impact-jpmorgan-foreclosure-what-it-means-la-apartments'],
	'la-rents-flat-what-it-means-for-apartment-owners': ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026', 'la-apartment-market-update-2026-vs-2025-ytd'],
};
