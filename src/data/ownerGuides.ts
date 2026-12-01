// The owner guide hub (/owner-guides/) groups the Insights articles by what an owner is trying to do. The Resources page and the
// link at the end of each article read this list too. An article may sit in more than one topic; its first topic here is its
// "home" topic. Any article not listed shows up under "More Guides" on the hub, so a new one is never left out.
// Keep the intros free of rates, limits and dates: those live in the articles, which are updated when the rules change.

export type GuideTopic = {
	id: string;
	title: string;
	intro: string;
	startHere: string; // article slug shown as the first read
	more: string[]; // the rest of the topic, in reading order
	links: { href: string; label: string }[]; // tools and service pages that go with the topic
};

export const guideTopics: GuideTopic[] = [
	{
		id: 'rent-rules',
		title: 'Rent Rules',
		intro: 'What you can raise, and when: City of Los Angeles rent stabilization, California’s statewide cap and emergency rent limits.',
		startHere: 'la-rso-rent-increase-rules-2026-apartment-owners',
		more: ['ab-1482-rent-cap-2026', 'sb-1365-emergency-rent-cap-la-apartment-owners', 'selling-la-apartment-building-with-tenants-rent-control'],
		links: [{ href: '/rent-increase-calculator/', label: 'Rent Increase Calculator' }],
	},
	{
		id: 'building-requirements',
		title: 'Building Requirements & Upkeep',
		intro: 'Inspections, habitability laws, adding units, and the maintenance that protects your income.',
		startHere: 'sb-721-balcony-inspection-los-angeles-apartment-owners',
		more: [
			'air-conditioning-law-los-angeles-apartment-owners-electrical-panel',
			'ab-628-stove-refrigerator-law-la-apartment-owners',
			'adu-laws-california-apartment-building-owners-2027',
			'el-nino-2026-la-apartment-owners-checklist',
			'utility-bill-diligence-la-apartment-owners',
		],
		links: [{ href: '/faqs/', label: 'Owner FAQs' }],
	},
	{
		id: 'taxes',
		title: 'Taxes, Measure ULA & 1031 Exchanges',
		intro: 'What can come out of a sale, how Measure ULA changes the math, and how an exchange can defer tax.',
		startHere: 'capital-gains-depreciation-recapture-selling-la-apartment-building',
		more: ['measure-ula-2026-thresholds-selling-la-apartment-building', 'measure-ula-hold-or-sell-la-apartment-building', '1031-exchange-into-triple-net-properties'],
		links: [
			{ href: '/measure-ula-calculator/', label: 'Measure ULA Calculator' },
			{ href: '/1031-exchanges/', label: '1031 Exchanges' },
			{ href: '/triple-net-dst/', label: 'Triple Net & DST Calculators' },
		],
	},
	{
		id: 'selling',
		title: 'Selling Your Building',
		intro: 'Deciding whether to sell, choosing how to market it and who represents you, and getting to the closing.',
		startHere: 'how-to-sell-an-apartment-building-in-los-angeles-step-by-step',
		more: [
			'should-i-sell-my-la-apartment-building',
			'how-to-choose-a-multifamily-broker-in-los-angeles',
			'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles',
			'selling-a-fourplex-or-small-apartment-building-in-los-angeles',
			'selling-la-apartment-building-with-tenants-rent-control',
			'broker-opinion-of-value-vs-appraisal-apartment-building',
			'selling-la-apartment-building-before-year-end',
		],
		links: [
			{ href: '/property-value/', label: 'Property Value Calculator' },
			{ href: '/broker-opinion-of-value/', label: 'Free Broker Opinion of Value' },
		],
	},
	{
		id: 'inherited',
		title: 'Inherited & Trust Property',
		intro: 'For heirs and trustees who are now responsible for an apartment building.',
		startHere: 'inherited-apartment-building-los-angeles-what-to-do',
		more: ['capital-gains-depreciation-recapture-selling-la-apartment-building'],
		links: [{ href: '/trust-and-estate-sales/', label: 'Trust & Estate Sales' }],
	},
	{
		id: 'values',
		title: 'Values & Market Data',
		intro: 'How apartment buildings are valued, and what recent Los Angeles sales show.',
		startHere: 'how-to-value-an-apartment-building-in-los-angeles',
		more: [
			'la-apartment-market-report-october-2026',
			'la-apartment-market-update-q3-2026',
			'la-apartment-cap-rates-and-prices-by-neighborhood-2026',
			'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm',
			'broker-opinion-of-value-vs-appraisal-apartment-building',
		],
		links: [
			{ href: '/market-report/', label: 'Monthly Market Report' },
			{ href: '/property-value/', label: 'Property Value Calculator' },
		],
	},
	{
		id: 'buying',
		title: 'Buying a Building',
		intro: 'Checking the numbers, arranging financing, and avoiding costly surprises.',
		startHere: 'la-apartment-building-due-diligence-checklist-for-buyers',
		more: [
			'financing-an-apartment-building-in-los-angeles',
			'mistakes-buying-an-apartment-building-in-los-angeles',
			'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm',
		],
		links: [{ href: '/listings/', label: 'Current Listings' }],
	},
];

export const homeTopicFor = (slug: string) => guideTopics.find((t) => t.startHere === slug || t.more.includes(slug));
