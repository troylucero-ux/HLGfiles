// Illustrations for Insights articles. src/pages/insights/[slug].astro looks up `articleVisuals[post.slug][section heading]` and renders each
// visual right after that section's paragraphs, using src/components/InsightVisual.astro. Add an article here to give it graphics; no template change needed.
// Facts in a visual must already be in the article text (and be sourced there); a visual restates, it never adds claims.

export type IconName = 'ruler' | 'building' | 'wrench' | 'clipboard' | 'search' | 'doc' | 'arrow' | 'shield' | 'clock' | 'warning' | 'check' | 'users' | 'home' | 'key';

export type Visual =
	| { kind: 'stats'; caption?: string; stack?: boolean; items: { value: string; label: string }[] }
	| { kind: 'timeline'; caption?: string; steps: { label: string; detail: string; tone?: 'warn' }[] }
	| { kind: 'cards'; caption?: string; tone?: 'warn'; items: { icon: IconName; title: string; text?: string }[] }
	| { kind: 'steps'; caption?: string; tone?: 'warn'; items: { icon: IconName; title: string; text?: string }[] }
	| { kind: 'compare'; caption?: string; yes: { title: string; items: string[] }; no: { title: string; items: string[] } }
	// Line chart of what a seller keeps after a flat transfer tax charged on the whole price once it passes `line` (prices in $M).
	| { kind: 'netLine'; caption: string; line: number; rate: number; from: number; to: number; decimals?: number; note?: string }
	// Horizontal bars, one panel per group. A bar's `tone` picks its color; the value is printed at the end of the bar.
	| { kind: 'bars'; caption?: string; unit?: 'pct' | 'usd'; groups: { title: string; rows: { label: string; value: number; tone: 'navy' | 'gold' }[] }[]; note?: string }
	// A where-things-stand board: each row says what it is and whether it is law now or still a plan.
	| { kind: 'status'; caption?: string; items: { icon: IconName; title: string; text: string; status: string; tone: 'law' | 'plan' }[] }
	| { kind: 'balcony' }
	| { kind: 'lot' }
	| { kind: 'table'; caption?: string; head: string[]; rows: string[][]; note?: string }
	| { kind: 'bills'; caption?: string; items: { bill: string; name: string; before: string; after: string; who: string; signed: string; tag: string; owners?: boolean }[] };

export const articleVisuals: Record<string, Record<string, Visual[]>> = {
	'la-apartment-operating-costs-trash-sewer-insurance': {
	"Rents Are Flat. Costs Aren’t Standing Still.": [
		{
			"kind": "table",
			"caption": "Four costs at a glance, City of LA",
			"head": [
				"Cost",
				"Direction",
				"What to know"
			],
			"rows": [
				[
					"Sewer",
					"Up",
					"75% since before October 2024"
				],
				[
					"Water",
					"Up and down",
					"3.3% higher on January 1"
				],
				[
					"Trash, 4 units or fewer",
					"Up",
					"$24.33 to $59.53 a unit for 3 and 4 units"
				],
				[
					"Trash, 5 units or more",
					"Could drop",
					"New contracts expected to start in early 2027"
				],
				[
					"Insurance",
					"Varies",
					"FAIR Plan up 29.1% on average for 4 units or fewer"
				]
			]
		}
	],
	"Sewer: The Increase That’s Easy to Miss": [
		{
			"kind": "bars",
			"caption": "Sewer charge for a typical building of 5 or more units",
			"unit": "usd",
			"groups": [
				{
					"title": "Per two-month bill",
					"rows": [
						{
							"label": "Before October 2024",
							"value": 858,
							"tone": "navy"
						},
						{
							"label": "Now",
							"value": 1499,
							"tone": "gold"
						},
						{
							"label": "July 2028",
							"value": 1770,
							"tone": "gold"
						}
					]
				}
			],
			"note": "Source: City of LA Sanitation, May 2024 report. Based on 148 billable units of water per bill."
		}
	],
	"Trash: It Depends on Your Building’s Size": [
		{
			"kind": "table",
			"caption": "Which trash system are you on?",
			"head": [
				"",
				"4 units or fewer",
				"5 units or more"
			],
			"rows": [
				[
					"Who picks up",
					"Usually the City",
					"Usually a private recycLA hauler"
				],
				[
					"What’s changing",
					"$59.53 a unit each month, up from $24.33 for 3 and 4 units",
					"New contracts, expected February to April 2027"
				],
				[
					"Direction",
					"Up",
					"Could drop"
				],
				[
					"Where to look",
					"LADWP bill",
					"Your hauler’s bill"
				]
			]
		}
	],
	"What a Higher Bill Does to Your Building’s Value": [
		{
			"kind": "stats",
			"stack": true,
			"caption": "What it takes off your value, at a 6.20% cap rate",
			"items": [
				{
					"value": "$16,100",
					"label": "off the value for every $1,000 in added yearly costs"
				},
				{
					"value": "$62,000",
					"label": "off the value for the $3,845 a year sewer example"
				}
			]
		}
	],
	"What to Do Now": [
		{
			"kind": "steps",
			"caption": "Four moves for 2027",
			"items": [
				{
					"icon": "search",
					"title": "Split the LADWP bill",
					"text": "Track water, sewer and trash as separate lines"
				},
				{
					"icon": "wrench",
					"title": "Hunt for leaks",
					"text": "Leaked water can raise your sewer charge too"
				},
				{
					"icon": "clipboard",
					"title": "Save your trash bills",
					"text": "Compare the last old bill with the first new one"
				},
				{
					"icon": "shield",
					"title": "Shop insurance early",
					"text": "Get more than one quote before you renew"
				}
			]
		}
	]
},
	'la-rents-flat-what-it-means-for-apartment-owners': {
		'What the Numbers Show': [
			{
				kind: 'bars',
				caption: 'Rent change in 12 months',
				unit: 'pct',
				groups: [
					{
						title: 'Median rent, Apartment List',
						rows: [
							{ label: 'City of LA', value: 0.1, tone: 'gold' },
							{ label: 'Nationally', value: 0.5, tone: 'navy' },
							{ label: 'LA metro', value: 0.7, tone: 'navy' },
							{ label: 'California', value: 3.6, tone: 'navy' },
						],
					},
				],
				note: 'Source: Apartment List, December 2026 report.',
			},
			{
				kind: 'table',
				caption: 'Three trackers, three answers',
				head: ['Tracker', 'Area', 'Rent', '12-month change'],
				rows: [
					['Apartment List', 'City of LA', '$2,073 median', '+0.1%'],
					['Realtor.com', 'City of LA (July to September)', '$2,708 median asking', '-3.3%'],
					['Zillow', 'LA metro area', '$2,902 typical', '+2.4%'],
				],
				note: 'Each tracker measures rent differently. None shows LA matching the 3.6% statewide figure.',
			},
		],
		'An Empty Unit Costs More Than an Increase Earns': [
			{
				kind: 'bars',
				caption: 'The math on a $2,073 unit',
				unit: 'usd',
				groups: [
					{
						title: 'Lost compared with gained',
						rows: [
							{ label: 'One empty month', value: 2073, tone: 'gold' },
							{ label: 'A year of a 3% increase', value: 746, tone: 'navy' },
						],
					},
				],
				note: 'Before any cleaning, repairs or leasing costs.',
			},
		],
		'The Legal Limit Is a Ceiling, Not a Target': [
			{
				kind: 'stats',
				stack: true,
				caption: 'The most you can raise',
				items: [
					{ value: '3%', label: 'City of LA rent-stabilized units, through June 30, 2027' },
					{ value: '8.7%', label: 'units covered by AB 1482, through July 2027' },
				],
			},
		],
		'What to Do Now': [
			{
				kind: 'steps',
				caption: 'Four moves for 2027',
				items: [
					{ icon: 'search', title: 'Compare each unit', text: 'Check similar units nearby, then decide one unit at a time' },
					{ icon: 'users', title: 'Talk to good tenants early', text: 'Reach out well before the lease ends' },
					{ icon: 'clipboard', title: 'Look at your costs', text: 'Utility bills are a good place to start' },
					{ icon: 'key', title: 'Fill the vacancy', text: 'Price it to rent now instead of waiting for more' },
				],
			},
		],
	},
	'new-la-mayor-nithya-raman-what-it-means-for-apartment-owners': {
		'What Happened': [
			{
				kind: 'status',
				caption: 'Where things stand on her first day',
				items: [
					{ icon: 'home', title: 'Rent limits', text: 'RSO units can go up 3% through June 30, 2027', status: 'Law today', tone: 'law' },
					{ icon: 'users', title: 'Office of Tenant Protections', text: 'One office to coordinate enforcement', status: 'Proposed', tone: 'plan' },
					{ icon: 'clock', title: 'Faster permits', text: 'A 60-day clock for projects that fit the zoning', status: 'Pledged', tone: 'plan' },
					{ icon: 'building', title: 'Measure ULA cut', text: 'Lower tax on the first sale of certain new buildings', status: 'Being drafted', tone: 'plan' },
				],
			},
		],
		'Rent Control: What Is Already Law': [
			{
				kind: 'stats',
				stack: true,
				caption: 'City of LA rent-stabilized units',
				items: [
					{ value: '3%', label: 'limit now, through June 30, 2027' },
					{ value: '90%', label: 'of inflation is the new formula' },
					{ value: '1–4%', label: 'lowest and highest the formula allows' },
				],
			},
		],
		'Tenant Protections: More Enforcement Is Likely': [
			{
				kind: 'cards',
				caption: 'The file to have ready',
				items: [
					{ icon: 'doc', title: 'Rent registration', text: 'Current for every covered unit' },
					{ icon: 'clipboard', title: 'Notices', text: 'Correct and on time' },
					{ icon: 'wrench', title: 'Repairs', text: 'Documented with dates and photos' },
				],
			},
		],
		'Permits: A 60-Day Goal': [
			{
				kind: 'stats',
				stack: true,
				caption: 'Her permit shot clock (a plan, not a rule yet)',
				items: [
					{ value: '60 days', label: 'projects that fit the zoning' },
					{ value: '120 days', label: 'projects that need a discretionary review' },
					{ value: '100 days', label: 'when she has said she would start' },
				],
			},
		],
		'Measure ULA: Reform Is Possible, Not Promised': [
			{
				kind: 'stats',
				stack: true,
				caption: 'What a City of LA seller pays today',
				items: [
					{ value: '$216,000+', label: '4% of the full price, at $5.4 million and up' },
					{ value: '$599,500+', label: '5.5% of the full price, at $10.9 million and up' },
				],
			},
		],
		'What to Do Now': [
			{
				kind: 'timeline',
				caption: 'Dates to watch',
				steps: [
					{ label: 'December 14, 2026', detail: 'Her four-year term begins' },
					{ label: 'Her first 100 days', detail: 'When she has said she would start on the permit clock' },
					{ label: 'Early to spring 2027', detail: 'The ULA pilot ordinance is written, then voted on (City estimates)' },
					{ label: 'July 1, 2027', detail: 'The next RSO rent limit takes effect' },
				],
			},
		],
	},
	"los-angeles-apartment-vacancy-rates-and-rents": {"Where the Market Stands":[{"kind":"stats","caption":"LA County apartments, December 2026","items":[{"value":"5.4%","label":"vacancy (7.9% nationally)"},{"value":"$2,365","label":"average asking rent per month"},{"value":"+0.4%","label":"rent change in 12 months"},{"value":"9,300 vs 8,700","label":"units filled vs new units finished"}]}],"Vacancy by Building Type":[{"kind":"bars","caption":"Vacancy by building type","unit":"pct","groups":[{"title":"Share of units empty","rows":[{"label":"Newer, high-end (4-5 star)","value":9,"tone":"gold"},{"label":"Mid-range (3 star)","value":5.4,"tone":"navy"},{"label":"Older, lower-cost (1-2 star)","value":4.6,"tone":"navy"},{"label":"All buildings","value":5.4,"tone":"navy"}]}],"note":"Source: CoStar, December 12, 2026. LA County."}],"Vacancy and Rents by Neighborhood":[{"kind":"bars","caption":"Vacancy by neighborhood","unit":"pct","groups":[{"title":"Share of units empty","rows":[{"label":"Downtown Los Angeles","value":9.3,"tone":"gold"},{"label":"Santa Monica","value":7.6,"tone":"gold"},{"label":"Hollywood","value":6.6,"tone":"gold"},{"label":"Koreatown","value":6.4,"tone":"gold"},{"label":"Mid-Wilshire","value":6.2,"tone":"gold"},{"label":"East Hollywood","value":6,"tone":"gold"},{"label":"Sherman Oaks","value":4.9,"tone":"navy"},{"label":"Studio City / North Hollywood","value":4.8,"tone":"navy"},{"label":"Long Beach / Ports","value":4.6,"tone":"navy"},{"label":"Van Nuys","value":4.6,"tone":"navy"},{"label":"Pasadena","value":4.3,"tone":"navy"},{"label":"South Bay","value":3.9,"tone":"navy"},{"label":"North Hills / Panorama City","value":3.5,"tone":"navy"},{"label":"South Los Angeles","value":3,"tone":"navy"}]}],"note":"Gold: above the county average of 5.4%. Source: CoStar, December 12, 2026. LA County."},{"kind":"table","caption":"Rents by neighborhood","head":["Area (CoStar submarket)","Vacancy","Average asking rent","12-month change"],"rows":[["Downtown Los Angeles","9.3%","$2,788","+0.6%"],["Santa Monica","7.6%","$3,530","-0.5%"],["Hollywood","6.6%","$2,394","-0.3%"],["Koreatown","6.4%","$1,975","-0.6%"],["Mid-Wilshire","6.2%","$2,824","-0.8%"],["East Hollywood","6.0%","$2,030","-0.5%"],["Sherman Oaks","4.9%","$2,505","+1.3%"],["Studio City / North Hollywood","4.8%","$2,257","-0.2%"],["Long Beach / Ports","4.6%","$2,046","+1.4%"],["Van Nuys","4.6%","$1,882","+1.4%"],["Pasadena","4.3%","$2,539","+1.6%"],["South Bay","3.9%","$2,115","+1.5%"],["North Hills / Panorama City","3.5%","$1,780","+0.2%"],["South Los Angeles","3.0%","$2,101","+1.7%"]],"note":"Source: CoStar, December 12, 2026. LA County."}],"Free Rent and Concessions":[{"kind":"stats","caption":"Free rent on new leases","items":[{"value":"1–2 months","label":"typical offer on a 12-month lease in many areas"},{"value":"2–3 months","label":"some Downtown and Santa Monica buildings"},{"value":"8.7%","label":"Downtown gap between asking rent and rent after concessions"}]}],"What Comes Next":[{"kind":"bars","caption":"CoStar forecast: average asking rent growth","unit":"pct","groups":[{"title":"Change per year","rows":[{"label":"2026","value":0.4,"tone":"navy"},{"label":"2027 (forecast)","value":1.6,"tone":"gold"},{"label":"2028 (forecast)","value":1.8,"tone":"gold"}]}],"note":"A forecast, not a promise. Source: CoStar, December 12, 2026. LA County."}]},
	"free-month-vs-lower-rent-los-angeles-apartments": {"What an Empty Month Costs":[{"kind":"bars","caption":"Lost rent compared with what an increase adds, $1,886 unit","unit":"usd","groups":[{"title":"Older-building average rent","rows":[{"label":"1 month empty","value":1886,"tone":"gold"},{"label":"2 months empty","value":3772,"tone":"gold"},{"label":"3 months empty","value":5658,"tone":"gold"},{"label":"A year of a 3% increase","value":679,"tone":"navy"}]}]},{"kind":"table","caption":"At other rent levels","head":["Monthly rent","1 month empty","2 months empty","3 months empty","A 3% increase adds per year"],"rows":[["$1,886 (older buildings)","$1,886","$3,772","$5,658","$679"],["$2,487 (mid-range)","$2,487","$4,974","$7,461","$895"],["$3,354 (newer buildings)","$3,354","$6,708","$10,062","$1,207"]],"note":"Source: CoStar average asking rents, December 2026."}],"Free Month or Lower Rent: A Side-by-Side":[{"kind":"bars","caption":"Rent collected: one month free vs. a lower rent","unit":"usd","groups":[{"title":"Year 1","rows":[{"label":"One month free","value":20746,"tone":"navy"},{"label":"Rent at $1,729","value":20748,"tone":"gold"}]},{"title":"Year 2","rows":[{"label":"One month free","value":23311,"tone":"navy"},{"label":"Rent at $1,729","value":21370,"tone":"gold"}]},{"title":"Two-year total","rows":[{"label":"One month free","value":44057,"tone":"navy"},{"label":"Rent at $1,729","value":42118,"tone":"gold"}]}]},{"kind":"table","caption":"Side by side","head":["","One month free","Rent lowered to $1,729"],"rows":[["Lease rent","$1,886","$1,729"],["Collected in year 1","$20,746","$20,748"],["Year 2 rent after a 3% increase","$1,943","$1,781"],["Collected in year 2","$23,311","$21,370"],["Two-year total","$44,057","$42,118"]],"note":"Illustration: $1,886 unit, 3% increase in year 2, tenant stays."}],"Lower the Rent or Wait for the Full Price?":[{"kind":"stats","caption":"First-year rent collected","items":[{"value":"$20,746","label":"rented one month late at $1,886"},{"value":"More","label":"rented today at any rent above $1,729"}]}],"What Your Rent Limit Does With a Concession":[{"kind":"cards","caption":"Three situations, three answers","items":[{"icon":"shield","title":"AB 1482 units","text":"An accepted concession does not lower the base rent"},{"icon":"warning","title":"City of LA RSO units","text":"Not confirmed. Check before offering a free month"},{"icon":"users","title":"A new tenant","text":"The rent you agree to is where future limits begin"}]}],"How This Affects Your Building's Value":[{"kind":"stats","caption":"Renting one unit for $157 less a month","items":[{"value":"$1,900","label":"less income a year"},{"value":"$34,000","label":"less value at a 5.5% cap rate (illustration)"}]}],"Before You Decide":[{"kind":"steps","caption":"Five checks before you decide","items":[{"icon":"search","title":"Compare similar units nearby, including what they give away."},{"icon":"clock","title":"Work out what you will collect over two years, not only the first month."},{"icon":"doc","title":"Put the full rent and the concession on separate lines in the lease."},{"icon":"shield","title":"Check which rent limit covers the unit."},{"icon":"building","title":"Think about what the rent roll will look like if you plan to sell soon."}]}]},
	'measure-ula-tax-cut-new-apartments-pilot': {
		'What Still Has to Happen': [
			{
				kind: 'table',
				caption: 'The six steps, from idea to law',
				head: ['Step', 'Status'],
				rows: [
					['1. Oversight committee reviews the plan', '✓ Done, October 2026'],
					['2. Housing Department reports to the council', '✓ Done, November 2026'],
					['3. Council orders a draft ordinance', '✓ Done, December 2026'],
					['4. City Attorney writes the ordinance', 'Next, early 2027'],
					['5. Oversight committee reviews the draft', 'To do, early 2027'],
					['6. Housing committee and full council vote', 'To do, spring 2027'],
				],
				note: 'Timeline from the Los Angeles Housing Department, October 22, 2026. Future dates are the City’s estimates.',
			},
		],
	},
	'prop-19-inherited-rental-property-apartment-building': {
		'What Your Heirs Will Pay: An Example': [
			{
				kind: 'table',
				caption: 'Example: an 8-unit rental building passed to children',
				head: ['', 'Before the parent’s death', 'After the children inherit'],
				rows: [
					['Assessed value', '$900,000', '$2,800,000'],
					['1% base property tax', '$9,000 a year', '$28,000 a year'],
					['Prop 19 exclusion', '—', 'None (rental property)'],
				],
				note: 'Illustration only. Voter-approved bonds and local assessments are added on top of the 1%.',
			},
		],
		'If Your Parent Lived in One of the Units': [
			{
				kind: 'stats',
				caption: 'Example: a $2,000,000 fourplex, parent lived in one unit',
				items: [
					{ value: '$400,000', label: 'assessed value before the parent’s death' },
					{ value: '$1,600,000', label: 'new assessed value if a child moves into the parent’s unit and files on time' },
					{ value: '$2,000,000', label: 'new assessed value with no exclusion' },
				],
			},
		],
		'The Family Home Rules and Deadlines': [
			{
				kind: 'timeline',
				caption: 'Family home exclusion: the clock starts at the date of death',
				steps: [
					{ label: 'Within 1 year', detail: 'The child makes it their principal residence' },
					{ label: 'Within 1 year', detail: 'The child files the homeowners’ exemption (no exceptions)', tone: 'warn' },
					{ label: 'Within 3 years', detail: 'File claim form BOE-19-P, or before any sale to someone else, if sooner' },
					{ label: 'Later', detail: 'If the child moves out, reassessment as of the next January 1' },
				],
			},
		],
	},
	'prop-13-property-taxes-california-apartment-owners': {
		'What Is Prop 13?': [
			{
				kind: 'stats',
				caption: 'Prop 13 at a glance',
				items: [
					{ value: '1%', label: 'base tax rate on assessed value' },
					{ value: '2%', label: 'most the assessed value can rise in a year' },
					{ value: '1.25%', label: 'total rate rarely exceeded in most of LA County' },
					{ value: '1978', label: 'approved by voters, 64.8% yes' },
				],
			},
		],
		'How Your Property Tax Is Calculated': [
			{
				kind: 'table',
				caption: 'Example: a building bought for $2,000,000',
				head: ['', 'Assessed value', '1% base tax'],
				rows: [
					['Year bought', '$2,000,000', '$20,000'],
					['After 5 years at 2% a year', '$2,208,162', '$22,082'],
					['After 10 years at 2% a year', '$2,437,989', '$24,380'],
					['Next owner buys at $3,000,000', '$3,000,000', '$30,000'],
				],
				note: 'Illustration only. Bonds and direct assessments are added on top, and in some years the increase was under 2%.',
			},
		],
		'What Resets Your Assessed Value': [
			{
				kind: 'cards',
				caption: 'What triggers a new assessed value',
				items: [
					{ icon: 'key', title: 'A sale', text: 'Reset to the price, with a supplemental bill.' },
					{ icon: 'building', title: 'New construction', text: 'Only the new part, such as an ADU, gets a new value.' },
					{ icon: 'users', title: 'More than 50% of an LLC or partnership changing hands', text: 'File form BOE-100-B within 90 days.' },
					{ icon: 'home', title: 'A transfer to your children', text: 'Since Feb. 16, 2021, rental property is reassessed.' },
				],
			},
		],
		'What Does Not Trigger a Reassessment': [
			{
				kind: 'cards',
				caption: 'Generally not reassessed (conditions apply)',
				items: [
					{ icon: 'users', title: 'Spouses and registered domestic partners' },
					{ icon: 'doc', title: 'Into your own revocable living trust', text: 'Watch when the trust becomes irrevocable.' },
					{ icon: 'building', title: 'Into an LLC you own in the same percentages', text: 'Later transfers of more than 50% can trigger it.' },
					{ icon: 'key', title: 'Refinancing', text: 'A deed of trust is not a change in ownership.' },
					{ icon: 'clipboard', title: 'Correcting a name or title, or substituting a trustee' },
					{ icon: 'home', title: 'Adding a joint tenant while you stay on title' },
				],
			},
		],
		'How Other States Tax Property Every Year': [
			{
				kind: 'table',
				caption: 'How a few states value apartment buildings',
				head: ['State', 'How often values change', 'Limit on increases'],
				rows: [
					['California', 'Only on a sale or new construction', '2% a year, or inflation if lower'],
					['Texas', 'At least every 3 years; many districts yearly', '20% a year for non-homestead property up to $5.32M (2026, temporary)'],
					['Florida', 'Every year', '10% a year for non-homestead property, except school taxes'],
					['Washington', 'Every year, at market value', 'No cap on value; each district’s levy can grow 1% a year'],
				],
				note: 'Simplified. Florida voters approved a property tax amendment in November 2026; check current rules.',
			},
		],
		'Challenges to Prop 13 Over the Years': [
			{
				kind: 'timeline',
				caption: 'Key dates',
				steps: [
					{ label: '1978', detail: 'Prop 13 passes; Prop 8 allows temporary decline-in-value reductions' },
					{ label: '1986', detail: 'Prop 58 excludes parent-child transfers' },
					{ label: '1992', detail: 'U.S. Supreme Court upholds Prop 13 in Nordlinger v. Hahn' },
					{ label: '1996', detail: 'Prop 193 adds grandchildren; Prop 218 limits local taxes and fees' },
					{ label: '2020', detail: 'Split roll (Prop 15) fails 48% to 52%; Prop 19 narrows family transfers' },
					{ label: '2024', detail: 'Prop 5 (55% vote for local bonds) fails; Taxpayer Protection Act removed from ballot' },
				],
			},
		],
	},
	'la-city-vs-la-county-rent-increase-limits': {
		'How to Check Which Rules Apply': [
			{
				kind: 'steps',
				caption: 'Three checks before you serve a rent increase',
				items: [
					{ icon: 'search', title: 'City or unincorporated?', text: 'Use the County’s District Map Look Up By Address or Z-Net map.' },
					{ icon: 'building', title: 'City of LA: check ZIMAS', text: 'The Housing tab shows whether the property is under the RSO.' },
					{ icon: 'clipboard', title: 'County: check the Rent Registry', text: 'Search by address or APN to see how the property is covered.' },
				],
			},
		],
		'Unincorporated LA County: 1.919%, or 2.919% for Small Landlords': [
			{
				kind: 'stats',
				caption: 'Unincorporated LA County, July 1, 2026 to June 30, 2027',
				items: [
					{ value: '1.919%', label: 'most covered units' },
					{ value: '2.919%', label: 'qualifying small property landlords' },
					{ value: '3.919%', label: 'qualifying luxury units' },
					{ value: '$90', label: 'yearly registration fee per covered unit' },
				],
			},
		],
		'Side by Side: City of LA vs. Unincorporated LA County': [
			{
				kind: 'table',
				caption: 'July 1, 2026 to June 30, 2027',
				head: ['', 'City of Los Angeles (RSO)', 'Unincorporated LA County'],
				rows: [
					['Allowable increase', '3%', '1.919% (2.919% small landlord, 3.919% luxury)'],
					['Buildings with a rent limit', 'Built on or before Oct. 1, 1978', '2+ units, certificate of occupancy on or before Feb. 1, 1995'],
					['Formula', '90% of CPI, 1% to 4%', '60% of CPI, capped at 3%, no floor'],
					['Increases', 'Once every 12 months', 'Once every 12 months'],
					['Notice (10% or less)', '30 days', '30 days'],
					['Yearly fees per unit', '$38.75 RSO + $67.94 SCEP, half can be passed on', '$90 fully covered, $30 eviction rules only'],
					['Fees due', 'End of February', 'September 30'],
					['Newer buildings', 'AB 1482 cap (8.7%) and Just Cause Ordinance', 'AB 1482 cap (8.7%) and County eviction rules'],
				],
				note: 'Sources: LAHD and LA County DCBA. AB 1482 figure is for increases from August 1, 2026. Exceptions apply; confirm before serving a notice.',
			},
		],
	},
	'selling-la-apartment-building-with-tenants-rent-control': {
		'How to Choose a Broker to Sell Your Rent-Controlled Apartment Building': [
			{
				kind: 'steps',
				caption: 'Five questions to ask every broker',
				items: [
					{ icon: 'building', title: 'Which rent-stabilized buildings have you sold?', text: 'Ask for addresses and who bought them.' },
					{ icon: 'ruler', title: 'How did you get to this price?', text: 'It should start from the rents in place and show the loss to lease.' },
					{ icon: 'users', title: 'Which buyers will you contact?', text: 'Some investors specialize in long-term, below-market tenants.' },
					{ icon: 'clock', title: 'How will you handle tenant access?', text: 'Notices, showing schedules, inspections and estoppels.' },
					{ icon: 'clipboard', title: 'What do you need from me before listing?', text: 'Rent roll, leases, deposits and City registration.' },
				],
			},
		],
		'How Buyers Price a Rent-Controlled Building': [
			{
				kind: 'table',
				caption: 'One building, two income pictures: 3815 Don Tomaso Dr (6 units)',
				head: ['', 'Rents in place', 'If units reach market rent'],
				rows: [
					['Net operating income', '$79,148', '$129,826'],
					['Cap rate at the same price', '6.33%', '10.39%'],
				],
				note: 'The market-rent column is a projection that depends on units turning over. Buyers must verify all figures.',
			},
		],
		'Vacant Units: What Rent Can the Next Owner Charge?': [
			{
				kind: 'compare',
				caption: 'Rent for the next tenant in an RSO unit, from LAHD’s bulletin',
				yes: { title: 'Usually can go to market', items: ['The tenant left voluntarily', 'Eviction for not paying the legal rent', 'Eviction for breaking the rental agreement and not fixing it', 'Disclosure notice filed, then a cash-for-keys agreement'] },
				no: { title: 'Exceptions (examples)', items: ['Eviction so the landlord, family or a resident manager could move in, even if they later leave', 'Eviction for refusing to sign a similar new rental agreement', 'Eviction for refusing reasonable access to the unit', 'Rented again within five years of an Ellis Act withdrawal'] },
			},
		],
		'Cash for Keys Before a Sale': [
			{
				kind: 'timeline',
				caption: 'Tenant buyout steps for RSO units',
				steps: [
					{ label: 'Give the City’s disclosure notice first', detail: 'It must be signed and dated before any offer or agreement.' },
					{ label: 'Put the agreement in writing', detail: 'In the tenant’s primary language, with the required cancellation statement in bold above the signature line.' },
					{ label: '30 days to cancel', detail: 'The tenant may cancel up to 30 days after everyone has signed, without penalty.' },
					{ label: 'File within 60 days', detail: 'The signed notice and agreement are filed with LAHD online.' },
				],
			},
		],
		'What to Gather Before You List': [
			{
				kind: 'cards',
				caption: 'Pre-listing file checklist',
				items: [
					{ icon: 'doc', title: 'Rent roll', text: 'Every unit, rent, move-in date and deposit, matched to the leases.' },
					{ icon: 'clipboard', title: 'Leases and notices', text: 'Leases, addenda and past rent increase notices.' },
					{ icon: 'shield', title: 'City records', text: 'RSO registration, fee receipts and any buyout filings.' },
					{ icon: 'home', title: 'Vacancy history', text: 'Why and when each vacant unit became vacant.' },
					{ icon: 'search', title: 'Income and expenses', text: 'The last 12 months, with utility bills.' },
					{ icon: 'wrench', title: 'Building reports', text: 'SB 721 inspection, seismic retrofit records and open code cases.' },
				],
			},
		],
	},
	'la-rso-rent-increase-rules-2026-apartment-owners': {
		'Key Takeaways': [
			{
				kind: 'stats',
				caption: 'City of Los Angeles RSO at a glance',
				items: [
					{ value: '3%', label: 'July 1, 2026 to June 30, 2027' },
					{ value: '12 months', label: 'between annual increases' },
					{ value: '30 days', label: 'written notice for an increase under 10%' },
					{ value: '0%', label: 'extra for utilities since February 2, 2026' },
				],
			},
		],
		'LA RSO Rent Increase by Year': [
			{
				kind: 'table',
				caption: 'Allowable annual RSO increase',
				head: ['Period', 'Increase'],
				rows: [
					['July 1, 2026 to June 30, 2027', '3%'],
					['July 1, 2025 to June 30, 2026', '3%'],
					['July 1, 2024 to June 30, 2025', '4%'],
					['February 1, 2024 to June 30, 2024', '4%'],
					['March 30, 2020 to January 31, 2024', '0% (freeze)'],
					['July 1, 2019 to March 29, 2020', '4%'],
				],
				note: 'Source: LAHD, Rent Stabilization Bulletin, Allowable Rent Increase.',
			},
		],
		'How Much Can You Raise the Rent in 2026?': [
			{
				kind: 'table',
				caption: 'A 3% increase at common rent levels',
				head: ['Current rent', '3% increase', 'New rent'],
				rows: [
					['$1,200', '$36.00', '$1,236.00'],
					['$1,500', '$45.00', '$1,545.00'],
					['$1,800', '$54.00', '$1,854.00'],
					['$2,000', '$60.00', '$2,060.00'],
					['$2,500', '$75.00', '$2,575.00'],
				],
				note: 'Surcharges are separate from the rent and are not included.',
			},
		],
		'Rules to Check Before You Send a Notice': [
			{
				kind: 'steps',
				items: [
					{ icon: 'search', title: 'Confirm the unit is under the RSO', text: 'Check the address on ZIMAS, under the Housing tab.' },
					{ icon: 'shield', title: 'Confirm registration is current', text: 'Rent cannot legally be collected unless annual registration fees are paid, unless the unit is exempt from registration.' },
					{ icon: 'clock', title: 'Check the last increase date', text: 'The annual increase applies once every 12 months.' },
					{ icon: 'ruler', title: 'Calculate on the rent only', text: 'Leave surcharges out of the 3% calculation.' },
					{ icon: 'doc', title: 'Give written notice', text: 'At least 30 days for an increase under 10%.' },
				],
			},
		],
		'Rent Increase Limits Around Los Angeles': [
			{
				kind: 'table',
				caption: 'Current limits by location',
				head: ['Location', 'Limit', 'When it applies'],
				rows: [
					['City of Los Angeles (RSO)', '3%', 'July 1, 2026 to June 30, 2027'],
					['Unincorporated LA County', '1.919% (2.919% small property, 3.919% luxury)', 'July 1, 2026 to June 30, 2027'],
					['Santa Monica rent control', '2.6%, $70 ceiling at higher rents', 'Effective September 1, 2026'],
					['Pasadena rent control', '2.5%', 'October 1, 2026 to September 30, 2027'],
					['West Hollywood', 'Sets its own yearly figure', 'See the city or our calculator'],
					['Statewide AB 1482 (LA area)', '8.7%', 'Increases from August 1, 2026, covered buildings only'],
				],
				note: 'Coverage differs by building. Qualifying rules apply to the small property and luxury figures.',
			},
		],
	},
	'sb-721-balcony-inspection-los-angeles-apartment-owners': {
		'Key Takeaways': [
			{
				kind: 'stats',
				caption: 'SB 721 at a glance',
				items: [
					{ value: '3+', label: 'dwelling units in the building' },
					{ value: '6 ft', label: 'walking surface above the ground' },
					{ value: '15%', label: 'of each type of element inspected' },
					{ value: '6 years', label: 'between inspections (next: January 1, 2032)' },
				],
			},
		],
		'Which Buildings Are Covered? Are Exterior Stairs and Walkways Included?': [
			{ kind: 'balcony' },
			{
				kind: 'compare',
				yes: {
					title: 'Generally covered',
					items: ['Wood-supported balconies, decks, and porches', 'Exterior stairways and walkways', 'Entry structures', 'Elements with a walking surface more than six feet above the ground'],
				},
				no: {
					title: 'Generally not covered',
					items: ['Steel or concrete structures', 'Patios at ground level', 'Condominium buildings (SB 326 applies instead)'],
				},
			},
		],
		'Who Can Do the Inspection': [
			{
				kind: 'cards',
				caption: 'The law lists four kinds of qualified inspector',
				items: [
					{ icon: 'ruler', title: 'Licensed architect', text: 'A California-licensed architect.' },
					{ icon: 'building', title: 'Civil or structural engineer', text: 'A licensed civil or structural engineer.' },
					{ icon: 'wrench', title: 'Building contractor', text: '“A,” “B,” or “C-5” license and five or more years building multistory wood-frame buildings.' },
					{ icon: 'clipboard', title: 'Certified inspector or official', text: 'Certified by a recognized state, national, or international association.' },
				],
			},
		],
		'SB 721 Repairs: What Happens If the Inspector Finds a Problem': [
			{
				kind: 'timeline',
				caption: 'The repair schedule under Health and Safety Code section 17973',
				steps: [
					{ label: 'Immediate threat: act right away', detail: 'Keep people off the balcony or stair until it is repaired. That counts as compliance.', tone: 'warn' },
					{ label: 'Written report within 45 days', detail: 'The inspector delivers a stamped or signed report after finishing the inspection.' },
					{ label: 'Apply for a repair permit within 120 days', detail: 'Counted from when you receive the report.' },
					{ label: 'Finish repairs within 120 days of permit approval', detail: 'Unless the local agency grants more time. A licensed contractor does the work.' },
					{ label: 'Repairs still not done at 180 days', detail: 'The inspector notifies you and the local enforcement agency.', tone: 'warn' },
					{ label: '30 days after that notice: penalties start', detail: '$100 to $500 per day until the repairs are complete, and the agency can record a building safety lien.', tone: 'warn' },
				],
			},
		],
		'Missed the Deadline? What to Do Now': [
			{
				kind: 'steps',
				caption: 'Four steps to get on track',
				items: [
					{ icon: 'search', title: 'Hire a qualified inspector', text: 'Schedule the inspection as soon as you can.' },
					{ icon: 'warning', title: 'Protect people first', text: 'If anything is an immediate threat, keep people off it and tell your tenants why.' },
					{ icon: 'doc', title: 'Check any older report', text: 'It must come from a listed inspector and cover each type of element. A pre-2019 report no longer counts.' },
					{ icon: 'clock', title: 'Start the repair clock', text: 'Apply for permits within 120 days of getting the report.' },
				],
			},
		],
		'Selling a Building: The Report Goes to the Buyer': [
			{
				kind: 'steps',
				caption: 'How the report follows the building',
				items: [
					{ icon: 'search', title: 'Inspect', text: 'A qualified inspector examines the balconies, decks, and stairs.' },
					{ icon: 'doc', title: 'Keep the reports', text: 'Keep them in your permanent records for at least two inspection cycles.' },
					{ icon: 'key', title: 'Deliver at sale', text: 'Disclose the reports and deliver them to the buyer when you sell.' },
				],
			},
		],
	},
	'la-apartment-building-due-diligence-checklist-for-buyers': {
		'Key Takeaways': [
			{
				kind: 'stats',
				caption: 'Due diligence at a glance',
				items: [
					{ value: '3', label: 'ways to check the rent roll' },
					{ value: '6', label: 'areas to check, from income to title' },
					{ value: 'Day 1', label: 'start the work the day escrow opens' },
					{ value: '$114,000', label: 'value lost to $8,000 of extra yearly expense at a 7% cap rate' },
				],
			},
		],
		'How the Due Diligence Period Works': [
			{
				kind: 'timeline',
				caption: 'From signed offer to a decision',
				steps: [
					{ label: 'Purchase agreement signed, escrow opens', detail: 'The buyer now has a set period to inspect the building and review its records.' },
					{ label: 'Start the work the same day', detail: 'Records, inspections, and the loan appraisal each take days, so run them at the same time.' },
					{ label: 'Check everything the seller told you', detail: 'Income, rent control, the building, permits, taxes and insurance, title and financing.' },
					{ label: 'Deposit becomes non-refundable at the end of the period', detail: 'The length of the period, the size of the deposit, and your right to cancel are all negotiated.', tone: 'warn' },
					{ label: 'What you find is leverage', detail: 'A lower price, a credit, or a decision to walk away before your deposit is at risk.' },
				],
			},
		],
		'1. Income: Check the Rent Roll Three Ways': [
			{
				kind: 'steps',
				caption: 'Compare the seller’s rent roll against three sources',
				items: [
					{ icon: 'doc', title: 'The leases', text: 'Look for rents that differ between documents and occupied units with no lease.' },
					{ icon: 'users', title: 'Tenant estoppels', text: 'Short statements in which each tenant confirms their rent, deposit, and lease dates.' },
					{ icon: 'clipboard', title: 'The seller’s bank deposits', text: 'The last several months of deposits, compared with the rent roll.' },
				],
			},
		],
		'2. Rent Control and Tenant Law': [
			{
				kind: 'cards',
				caption: 'Which rules apply in the City of Los Angeles',
				items: [
					{ icon: 'building', title: 'Certificate of occupancy on or before October 1, 1978', text: 'Generally covered by the Rent Stabilization Ordinance (RSO).' },
					{ icon: 'home', title: 'Newer buildings', text: 'Typically fall under the statewide AB 1482 cap.' },
					{ icon: 'key', title: 'Other cities', text: 'Santa Monica, West Hollywood, and Beverly Hills have their own rent control.' },
				],
			},
		],
		'3. The Physical Building': [
			{
				kind: 'cards',
				caption: 'What most often drives cost in older Los Angeles buildings',
				items: [
					{ icon: 'home', title: 'Roof and drainage', text: 'Flat roofs, aging flashing, and clogged drains show up fast in a wet winter.' },
					{ icon: 'wrench', title: 'Plumbing', text: 'Older buildings may still have galvanized or cast-iron pipes. Have a plumber scope the lines.' },
					{ icon: 'warning', title: 'Electrical', text: 'Ask what panels the building has and whether any are brands inspectors flag.' },
					{ icon: 'building', title: 'Seismic', text: 'Pre-1978 wood-frame soft-story buildings must be retrofitted under a 2015 ordinance. Ask for proof the work was permitted.' },
					{ icon: 'ruler', title: 'Balconies and stairs', text: 'Three or more units with elevated wood-supported balconies or stairs need an SB 721 inspection report.' },
					{ icon: 'check', title: 'Appliances', text: 'Leases entered, amended, or extended on or after January 1, 2026 need a working stove and refrigerator.' },
					{ icon: 'shield', title: 'Lead paint', text: 'Sellers of housing built before 1978 must disclose known lead-based paint hazards.' },
				],
			},
		],
		'5. Taxes, Insurance, and Transfer Costs': [
			{
				kind: 'cards',
				items: [
					{ icon: 'building', title: 'Property tax', text: 'A purchase triggers a reassessment. The base rate is 1% of the purchase price, plus voter-approved charges.' },
					{ icon: 'shield', title: 'Insurance', text: 'Get quotes before you remove contingencies, and ask for the seller’s claims history.' },
					{ icon: 'arrow', title: 'Transfer taxes', text: 'Measure ULA is figured on the gross price, including any loan the buyer assumes.' },
				],
			},
		],
		'Red Flags': [
			{
				kind: 'cards',
				tone: 'warn',
				caption: 'Signs to slow down',
				items: [
					{ icon: 'warning', title: 'Rents that do not match', text: 'Rent roll rents that tenants or leases contradict.' },
					{ icon: 'warning', title: 'Expenses that look too low', text: 'Or a seller who will not provide actual bills.' },
					{ icon: 'warning', title: 'RSO gaps', text: 'No record of RSO registration, or increases above what the law allowed.' },
					{ icon: 'warning', title: 'Unrecorded units', text: 'Units that are rented but not on the City’s records.' },
					{ icon: 'warning', title: '“Minor” deferred maintenance', text: 'The seller calls it minor and the inspector does not.' },
					{ icon: 'warning', title: 'Resistance to checking', text: 'A seller who resists estoppels or access to units.' },
				],
			},
		],
		'Build the Right Team': [
			{
				kind: 'cards',
				caption: 'Most buyers need',
				items: [
					{ icon: 'doc', title: 'A real estate attorney' },
					{ icon: 'search', title: 'A licensed inspector' },
					{ icon: 'clipboard', title: 'A CPA' },
					{ icon: 'key', title: 'A lender' },
					{ icon: 'home', title: 'A broker who knows the neighborhood' },
				],
			},
		],
	},
	'adu-laws-california-apartment-building-owners-2027': {
		'Four New Laws at a Glance': [
			{
				kind: 'bills',
				caption: 'All four are statewide California laws. Signed in September 2026, expected to take effect January 1, 2027.',
				items: [
					{
						bill: 'SB 1117',
						name: 'ADU impact fees',
						before: 'Impact fees on an ADU over 750 SF are set in proportion to the size of the main home.',
						after: 'On a lot with up to two ADUs, the fee applies only to the area above 750 SF.',
						who: 'Owners adding ADUs, including on apartment lots',
						signed: 'Signed Sept. 29, 2026 | Chapter 809',
						tag: 'Matters to apartment owners',
						owners: true,
					},
					{
						bill: 'AB 956',
						name: 'ADUs on single-family lots',
						before: 'A city must approve one new detached ADU on a single-family lot.',
						after: 'It must approve two. HOA and deed limits are also blocked on lots zoned to allow single-family homes.',
						who: 'Single-family and HOA property owners',
						signed: 'Signed Sept. 29, 2026 | Chapter 791',
						tag: 'Mostly single-family',
					},
					{
						bill: 'SB 1169',
						name: 'Subdivision maps last longer',
						before: 'An approved tentative map expires after 24 months, with up to 24 more by local ordinance.',
						after: '48 months, with up to 36 more by local ordinance, including maps not expired on Dec. 31, 2026.',
						who: 'Developers and land owners with approved maps',
						signed: 'Signed Sept. 20, 2026 | Chapter 423',
						tag: 'Developers and land',
					},
					{
						bill: 'AB 1621',
						name: 'Faster permit reviews',
						before: 'Permit appeals are decided within 60 business days (25 units or fewer) or 90 (26 or more).',
						after: '30 or 45 business days, and no more than two plan check reviews on a building permit.',
						who: 'Builders of housing projects waiting on permits',
						signed: 'Signed Sept. 29, 2026 | Chapter 780',
						tag: 'Developers and land',
					},
				],
			},
		],
		'Key Takeaways': [
			{
				kind: 'stats',
				caption: 'ADUs on an apartment lot at a glance',
				items: [
					{ value: '8', label: 'detached ADUs at most, and never more than the existing unit count' },
					{ value: '25%', label: 'of existing units can be created from non-livable space (at least one)' },
					{ value: '60 days', label: 'for the city to act on a complete application' },
					{ value: '750 SF', label: 'ADUs at or under this size pay no impact fees' },
				],
			},
		],
		'Two Ways to Add Units to an Existing Apartment Building': [
			{ kind: 'lot' },
			{
				kind: 'cards',
				caption: 'Space that can become ADUs inside the building',
				items: [
					{ icon: 'key', title: 'Garages and passageways', text: 'Parts of the building not used as livable space.' },
					{ icon: 'building', title: 'Basements and attics', text: 'Each new unit has to meet state building standards for dwellings.' },
					{ icon: 'wrench', title: 'Storage and boiler rooms', text: 'At least one unit, and up to 25 percent of the existing units.' },
				],
			},
		],
		'Height, Setbacks, and What a City Cannot Require': [
			{
				kind: 'compare',
				caption: 'Minimum rights for detached ADUs',
				yes: {
					title: 'A city has to allow',
					items: ['At least 16 feet of height (18 feet near major transit or on a multistory multifamily lot)', 'Side and rear setbacks of no more than four feet', 'No changes to an existing building with a smaller setback'],
				},
				no: {
					title: 'A city cannot require',
					items: ['Design standards the statute does not authorize', 'Correction of nonconforming zoning conditions', 'Fire sprinklers in the ADU if the main building has none, or in the existing building because of the ADU'],
				},
			},
		],
		'How Long Approval Takes': [
			{
				kind: 'timeline',
				caption: 'From application to permit',
				steps: [
					{ label: 'Submit a complete application', detail: 'A complete package starts the clock. Missing documents can start it late.' },
					{ label: 'The city applies objective standards', detail: 'Ministerial review: no discretionary hearing.' },
					{ label: 'The city acts within 60 days', detail: 'For a lot that already has a single-family or multifamily home.' },
				],
			},
		],
		'What an ADU Costs in Fees': [
			{
				kind: 'cards',
				caption: 'How the impact fee rules stack up (section 66311.5, as changed by SB 1117 from January 1, 2027)',
				items: [
					{ icon: 'check', title: '750 SF or less', text: 'No impact fees. For a junior ADU, 500 SF or less.' },
					{ icon: 'ruler', title: 'Over 750 SF, up to two ADUs on the lot', text: 'Impact fees only on the area above 750 SF, proportionate to the main dwelling.' },
					{ icon: 'building', title: 'More than two ADUs on the lot', text: 'The earlier proportionate rule continues for ADUs over 750 SF.' },
					{ icon: 'doc', title: 'Not impact fees', text: 'Utility connection fees and capacity charges, permits, plan check, and construction.' },
				],
			},
		],
		'Rent Control and Tenants in Los Angeles': [
			{
				kind: 'steps',
				caption: 'Before you build in a rent-stabilized building',
				items: [
					{ icon: 'search', title: 'Get an RSO answer', text: 'Ask the LAHD RSO Determinations Unit about your building and the new unit.' },
					{ icon: 'key', title: 'Plan for parking and storage', text: 'Removing a service a tenant had from the start of the tenancy requires a rent reduction.' },
					{ icon: 'doc', title: 'Give written notice', text: 'Any change to the terms of a tenancy needs notice that complies with state law.' },
				],
			},
		],
		'ADU Potential When You Sell or Buy': [
			{
				kind: 'cards',
				caption: 'How we see ADU potential from the buyer’s side',
				items: [
					{ icon: 'check', title: 'Permitted, built, rented', text: 'Priced like other income, with permits, final sign-offs, and rent history behind it.' },
					{ icon: 'clipboard', title: 'Plans and fee estimate in hand', text: 'Easier to price than an open question.' },
					{ icon: 'warning', title: 'Potential on paper', text: 'An option the buyer has to verify for zoning, utilities, parking, tenants, cost, and timing.' },
				],
			},
		],
	},
	'measure-ula-2026-thresholds-selling-la-apartment-building': {
		'The Dead Zone Above Each Threshold': [
			{
				kind: 'netLine',
				caption: 'What a seller keeps as the price crosses the $5.4 million line',
				line: 5.4,
				rate: 0.04,
				from: 4.9,
				to: 6.2,
				decimals: 3,
				note: 'The 4% tax is on the full price, before commissions, the regular transfer tax and other closing costs. The same shape repeats at $10.9 million.',
			},
			{
				kind: 'stats',
				caption: 'The numbers behind the dead zone',
				items: [
					{ value: '$216,000', label: 'ULA tax on a $5,400,001 sale (4% of the full price)' },
					{ value: '$120,000', label: 'less kept at $5.5 million than at $5.4 million' },
					{ value: '$5.625M', label: 'price needed to net the same as $5.4 million' },
					{ value: '$67,500', label: 'less kept at $10.9 million than at $10.8 million' },
				],
			},
		],
		'What Sellers Near a Threshold Can Do': [
			{
				kind: 'steps',
				caption: 'Four things to weigh before you list',
				items: [
					{ icon: 'ruler', title: 'Price with the threshold in mind', text: 'Model your net proceeds at several prices before you list.' },
					{ icon: 'clock', title: 'Watch the calendar', text: 'The thresholds adjust every year for inflation.' },
					{ icon: 'warning', title: 'Do not count on a 1031 exchange', text: 'It can defer capital gains tax, but it does not exempt a sale from ULA.' },
					{ icon: 'users', title: 'Know who the buyer is', text: 'In narrow cases, sales to qualified affordable housing nonprofits and government agencies are exempt.' },
				],
			},
		],
	},
	'measure-ula-hold-or-sell-la-apartment-building': {
		'What the Tax Costs at Different Prices': [
			{
				kind: 'table',
				caption: 'Transfer taxes on a City of Los Angeles sale, closing after June 30, 2026',
				head: ['Sale price', 'ULA tax', 'All transfer taxes', 'Share of price'],
				rows: [
					['$6,000,000', '$240,000', '$273,600', '4.56%'],
					['$12,000,000', '$660,000', '$727,200', '6.06%'],
				],
				note: 'Before commissions, other closing costs and income taxes. All transfer taxes = ULA, the City 0.45% tax and the LA County tax.',
			},
		],
		'The Tax in Terms of Income': [
			{
				kind: 'stats',
				caption: 'A $6,000,000 building at a 5.5% cap rate',
				items: [
					{ value: '$330,000', label: 'Net operating income a year' },
					{ value: '$240,000', label: 'ULA tax, paid once at the sale' },
					{ value: '8.7 months', label: 'of the building’s income' },
				],
			},
		],
		'Reasons Owners Choose to Hold': [
			{
				kind: 'cards',
				caption: 'Three reasons to hold',
				items: [
					{ icon: 'home', title: 'The income continues', text: 'You keep collecting net operating income, and the tax is not due until you sell.' },
					{ icon: 'arrow', title: 'The thresholds move up', text: 'The City adjusts both lines every year for inflation.' },
					{ icon: 'users', title: 'A planned handoff', text: 'An heir’s income tax on a sale soon after inheriting is often small. Ask your CPA and attorney.' },
				],
			},
		],
		'Questions to Ask Before You Decide': [
			{
				kind: 'steps',
				caption: 'Five questions',
				items: [
					{ icon: 'ruler', title: 'What would I net at today’s price, and just under the nearest line?' },
					{ icon: 'wrench', title: 'What does the building earn, and what repairs or compliance costs are coming?' },
					{ icon: 'key', title: 'What will I do with the money?' },
					{ icon: 'search', title: 'Is my price close enough to a line that a modest change would leave me with more?' },
					{ icon: 'users', title: 'Which tax advisor and attorney will confirm how ULA and my income taxes apply?' },
				],
			},
		],
		'If Your Building Is Near a Line': [
			{
				kind: 'netLine',
				caption: 'What a seller keeps as the price crosses the $5.4 million line',
				line: 5.4,
				rate: 0.04,
				from: 4.9,
				to: 6.2,
				decimals: 3,
				note: 'The 4% tax is on the full price, before commissions, the regular transfer tax and other closing costs.',
			},
		],
	},
	'measure-ula-price-line-la-apartment-sales-what-to-change': {
		'Key Takeaways': [
			{
				kind: 'stats',
				caption: 'July 2025 to June 2026, 5+ unit apartments (CoStar)',
				items: [
					{ value: '17', label: 'City of LA sales just under the line ($5.1M to $5.3M)' },
					{ value: '0', label: 'City of LA sales just over it ($5.3M to $5.52M)' },
					{ value: '10 and 7', label: 'Same ranges, rest of LA County (no ULA)' },
				],
			},
		],
		'What Measure ULA Charges': [
			{
				kind: 'netLine',
				caption: 'What a seller keeps as the price crosses the $5.3 million line',
				line: 5.3,
				rate: 0.04,
				from: 4.9,
				to: 6.1,
				note: 'The 4% tax is on the full price, before commissions, the regular transfer tax and other closing costs. The line was $5.3 million from July 2025 to June 2026 and is $5.4 million now.',
			},
		],
		'What the Sales Show': [
			{
				kind: 'bars',
				caption: 'Sales just under the line vs just over it',
				groups: [
					{
						title: 'Around the $5.3M line',
						rows: [
							{ label: 'City of LA, under', value: 17, tone: 'navy' },
							{ label: 'City of LA, over', value: 0, tone: 'gold' },
							{ label: 'Rest of County, under', value: 10, tone: 'navy' },
							{ label: 'Rest of County, over', value: 7, tone: 'gold' },
						],
					},
					{
						title: 'Within 10% of the $10.6M line',
						rows: [
							{ label: 'City of LA, under', value: 9, tone: 'navy' },
							{ label: 'City of LA, at or over', value: 0, tone: 'gold' },
							{ label: 'Rest of County, under', value: 7, tone: 'navy' },
							{ label: 'Rest of County, at or over', value: 7, tone: 'gold' },
						],
					},
				],
				note: 'Rest of County = other LA County cities where ULA does not apply. One year of CoStar data and small counts: a pattern, not proof.',
			},
			{
				kind: 'stats',
				caption: 'Sales above the $5.3M line, July 2025 to June 2026',
				items: [
					{ value: '121', label: 'City of LA sales closed above $5.3 million' },
					{ value: '119', label: 'of them closed more than 10% above it (about $5.8 million or more)' },
				],
			},
		],
		'A Loss Still Gets Taxed: An Example': [
			{
				kind: 'stats',
				caption: 'Example only: bought at $10,000,000, worth $7,000,000 today',
				items: [
					{ value: '-$3,000,000', label: 'Value already lost (30%)' },
					{ value: '$280,000', label: 'Measure ULA tax at 4% of $7,000,000' },
					{ value: '$319,200', label: 'Total transfer taxes with the City and County taxes' },
				],
			},
		],
		'My First Recommendation: Repeal the Tax': [
			{
				kind: 'steps',
				caption: 'How a sale that does not happen costs revenue (my view)',
				tone: 'warn',
				items: [
					{ icon: 'key', title: 'The owner decides to hold', text: 'The tax makes selling too expensive, or a refinance gets the cash instead.' },
					{ icon: 'shield', title: 'No change of ownership', text: 'Under Proposition 13 the building is not reassessed.' },
					{ icon: 'clock', title: 'Assessed value stays low', text: 'It can rise by no more than 2% a year.' },
					{ icon: 'warning', title: 'Revenue is missed every year', text: 'The extra property tax from a reassessment is not collected until the building changes hands.' },
				],
			},
		],
		'At the Very Least, Tax the Gain, Not the Price': [
			{
				kind: 'compare',
				caption: 'The same example, two ways to charge the tax',
				yes: { title: 'Tax on the gain (my proposal)', items: ['Bought at $10,000,000, sold at $7,000,000: no gain, so no tax', 'Reaches owners who sold for more than they paid', 'Leaves alone owners who sold at a loss'] },
				no: { title: 'Tax on the whole price (today)', items: ['$280,000 owed on top of a $3,000,000 loss', 'Owed whether the owner made or lost money', 'Charged before the loan payoff, commission and closing costs'] },
			},
		],
	},
};
