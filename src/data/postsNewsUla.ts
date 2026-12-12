// Measure ULA pilot news article. Sources: LAHD framework (Oct 22, 2026), MyNewsLA and The Real Deal (Dec 8, 2026). CF 26-0782.
// Update when the City releases the draft ordinance (City timeline: early 2027, council vote spring 2027).
import type { Post } from './posts';

export const ulaPosts: Post[] = [
	{
		slug: 'measure-ula-tax-cut-new-apartments-pilot',
		author: 'troy-lucero',
		title: 'LA’s Measure ULA Tax Cut for New Apartments Isn’t Law Yet: What Still Has to Happen',
		seoTitle: 'Measure ULA Tax Cut for New Apartments: Not Law Yet',
		description:
			'The LA City Council voted to draft a Measure ULA tax cut for some new apartment buildings. See what still has to happen and what it means for owners.',
		date: '2026-12-12',
		image: {
			src: '/images/insights/measure-ula-pilot.webp',
			alt: 'Cover for LA apartment owners: ULA tax cut? Not law yet. 3 steps done, 3 to go.',
			width: 1200,
			height: 900,
		},
		highlights: [
			'The LA City Council voted to have a Measure ULA tax cut written up for some new apartment buildings. It is not law yet.',
			'Three steps are done and three are left, including another council vote. The City’s timeline points to spring 2027.',
			'Existing buildings would not qualify. If you are selling, plan on today’s rates.',
		],
		sections: [
			{
				heading: 'What’s Happening',
				paragraphs: [
					'Measure ULA is the City of Los Angeles tax on sales above $5.4 million. It is 4% of the full price, or 5.5% at $10.9 million and up.',
					'On December 8, 2026, the City Council voted 13-0 to have a five-year pilot program written up, [MyNewsLA reported](https://mynewsla.com/government/2026/12/08/la-council-advances-pilot-program-to-reduce-measure-ula-tax/). It would lower or remove that tax the first time certain new apartment buildings are sold.',
					'The savings could be large. In the City’s own example, a new 40-unit building sells for $30 million. The tax would drop from $1,650,000 to $900,000.',
				],
			},
			{
				heading: 'What Still Has to Happen',
				paragraphs: [
					'The vote did not change the tax. It only told City staff to write the ordinance. Here are the six steps from the Housing Department’s [October presentation](https://ens.lacity.org/lahd/lahduhlaco_agd/lahdlahduhlaco_agd3684200990_10222026.pdf).',
					'If the council passes it, an ordinance normally goes to the mayor to sign or veto. The dates are estimates, and the plan could change or fail along the way.',
				],
			},
			{
				heading: 'What It Means for Apartment Owners',
				paragraphs: [
					'**If you own an existing building:** It would not qualify. The plan covers new projects that get their permits after the program starts and include affordable units. We would not delay a sale because of it.',
					'**If your property could be redeveloped:** This one is worth watching. A lower tax could help a builder’s numbers, which could make some sites more attractive. Replacing rent-stabilized units would come with extra rules.',
					'Thinking about selling? Run your price through our [Measure ULA calculator](/measure-ula-calculator/), or get a [free broker opinion of value](/broker-opinion-of-value/).',
					'We will update this article when the City releases the draft ordinance. This is general information, not legal, tax or financial advice.',
				],
			},
		],
	},
];

export const ulaRelated: Record<string, string[]> = {
	'measure-ula-tax-cut-new-apartments-pilot': ['measure-ula-2026-thresholds-selling-la-apartment-building', 'measure-ula-price-line-la-apartment-sales-what-to-change', 'measure-ula-hold-or-sell-la-apartment-building'],
};
