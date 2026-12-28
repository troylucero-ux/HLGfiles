// LA multifamily news articles (from the /la-news workflow), Dec 2026 and later. Kept in their own file so posts.ts stays manageable;
// posts.ts spreads these into allPosts and relatedPostSlugs. Every fact comes from a source linked in the article,
// and "what it means" paragraphs are Troy's opinion, worded as opinion. Do not publish a draft before Troy approves it.
import type { Post } from './posts';
import { RENT_EMERGENCY_SHORT } from './emergencyRentNote';

export const newsPosts: Post[] = [
{
	"slug": "la-apartment-operating-costs-trash-sewer-insurance",
	"author": "troy-lucero",
	"title": "LA Apartment Costs: What’s Going Up, and What Could Go Down",
	"seoTitle": "LA Apartment Operating Costs: Trash, Sewer, Insurance",
	"description": "LA’s sewer rate is up 75% since 2024. Trash bills could drop for buildings of 5 or more units. What it means for your building’s value.",
	"date": "2026-12-28",
	"toc": true,
	"takeBoxes": true,
	"image": {
		"src": "/images/insights/la-apartment-costs.webp",
		"alt": "Cover for LA apartment owners: One City rate is up 75%. Can you guess which one? Hint: it is not water or trash. Source: City of LA Sanitation.",
		"width": 1200,
		"height": 900
	},
	"highlights": [
		"The City’s sewer rate is up 75% since before October 2024, and two more increases are already scheduled.",
		"Trash depends on your building’s size. Small buildings on City pickup now pay $59.53 a unit each month. Buildings of five or more units could see lower bills in 2027.",
		"City rent-stabilized (RSO) rents can go up 3% through June 30, 2027, and the extra increase for owners who pay utilities is gone.",
		"At a 6.20% cap rate, every $1,000 in added yearly costs takes about $16,100 off a building’s value."
	],
	"sections": [
		{
			"heading": "Rents Are Flat. Costs Aren’t Standing Still.",
			"paragraphs": [
				"Asking rents across LA County are up just 0.4% in a year, and vacancy is 5.4%, according to CoStar. In the City of Los Angeles, rent-stabilized units can go up 3% through June 30, 2027.",
				"Owners who paid for utilities used to be able to add up to 2% more. The City Council took that away when it rewrote the rent formula, [LAist reported](https://laist.com/news/housing-homelessness/los-angeles-city-rent-control-stabilization-vote-three-percent-increase-housing-landlord-tenant). When a water or sewer bill goes up now, more of it stays with the owner.",
				"Not every cost is moving the same way. Here is where four of them stand in the City of LA."
			]
		},
		{
			"heading": "Sewer: The Increase That’s Easy to Miss",
			"paragraphs": [
				"The sewer charge is on your LADWP bill, so it is easy to mistake it for water. Before October 2024 the City charged $5.80 for every 100 cubic feet (748 gallons). [Today it is $10.13](https://sanitation.lacity.gov/documents/2026-2027-general-sewer-service-charge-information-packet-eff-jul-2026), or 75% more. The [City’s schedule](https://cityclerk.lacity.org/onlinedocs/2023/23-0600-s9_rpt_BOS_5-01-2024.pdf) takes it to $11.01 in July 2027 and $11.96 in July 2028.",
				"The City’s own example for a typical building of five or more units shows the sewer charge going from $858 to $1,499 per two-month bill. That is about $3,845 more a year for the same amount of water.",
				"**What We Think It Means** If you pay the water bill for your building, this may be the first cost to look at. The rate is out of your hands. The gallons are not, and a leak can cost you twice: once for the water and again for the sewer."
			]
		},
		{
			"heading": "Water: Up and Down, Not Straight Up",
			"paragraphs": [
				"LADWP resets its water rates every January and July. The [first-tier rate for apartment buildings](https://www.ladwp.com/account/customer-service/water-rates/schedule-b-multiple-unit-residential) was $11.586 per 100 cubic feet in the first half of 2026 and $10.885 in the second half. It goes to $11.243 on January 1, 2027.",
				"That is 3.3% higher than today, and still lower than the rate in early 2026. If your bill jumped much more than that, look at your sewer charge and your usage before you blame the water rate."
			]
		},
		{
			"heading": "Trash: It Depends on Your Building’s Size",
			"paragraphs": [
				"**Four units or fewer.** Buildings on City trash pickup pay the Solid Resources Fee through their LADWP bill. Triplexes and fourplexes paid [$24.33 a unit each month](https://cityclerk.lacity.org/onlinedocs/2023/23-0600-S9_rpt_bos_3-21-25.pdf) before November 2025. They now pay [$59.53](https://sanitation.lacity.gov/services/solid-resources-fee), the same as a house. For a fourplex, that is about $1,690 more a year. The fee goes to $60.44 in July 2027.",
				"**Five units or more.** Most of these buildings use a private hauler through the City’s recycLA program. On December 2, 2026, the City Council voted 14-0 for new contracts, [MyNewsLA reported](https://mynewsla.com/government/2026/12/02/la-council-approves-six-new-service-providers-for-trash-collection-2/). The City projects lower bills for about 95% of comparable accounts, with a median savings of about $140 a month. Extra charges for access, distance and overfilled bins are supposed to go away.",
				"Read that number with care. It compares the new contracts with [extending the old ones](https://patch.com/california/los-angeles/la-trash-overhaul-could-cut-bills-95-apartments-businesses), not with the bill you have now. Rates can also rise by up to [5% a year](https://www.wastedive.com/news/los-angeles-approves-5b-commercial-waste-contracts-recycla/876000/). One company that was not chosen has filed a protest, and we have not seen a ruling on it. The new service is expected to start between February 1 and April 30, 2027.",
				"**What We Think It Means** For buildings of five or more units, this could be one of the few costs that goes down in 2027. We would not count on the savings until the first new bill arrives."
			]
		},
		{
			"heading": "Insurance: Size Matters Here Too",
			"paragraphs": [
				"The California FAIR Plan covers owners who can’t find insurance elsewhere. Its rates for homes and small buildings went up by an [average of 29.1%](https://www.jvmlending.com/blog/california-fair-plan-rate-increase/) for policies that start or renew on or after October 15, 2026. That is the program for buildings of [up to four units](https://www.cfpnet.com/). Buildings of five or more units fall under its commercial program, which is priced separately.",
				"We did not find a reliable 2026 figure for LA apartment insurance. Nationally, the yearly cost rose from $502 a unit in 2021 to $777 in 2024, according to National Apartment Association figures [cited by Insurance Business](https://www.insurancebusinessmag.com/us/news/property/brokers-face-a-multifamily-coverage-gap-as-la-tenant-suits-surge-601604.aspx). The same article says property coverage has eased this year while liability coverage remains hard to get.",
				"**What We Think It Means** Get more than one quote, and start well before your renewal date. A buyer will get their own quote, so knowing yours early means fewer surprises in escrow."
			]
		},
		{
			"heading": "What a Higher Bill Does to Your Building’s Value",
			"paragraphs": [
				"Buyers price a building on its net operating income: the rent it collects minus what it costs to run. When a cost goes up and rent doesn’t, the value drops by much more than the bill.",
				"Through November 2026, the median cap rate for rent-controlled buildings in the City of LA was 6.20%, up from 5.80% a year earlier, based on [our review of CoStar sales](/insights/la-apartment-market-update-2026-vs-2025-ytd/). At 6.20%, every $1,000 in added yearly costs takes about $16,100 off the value. The $3,845 sewer example above works out to about $62,000.",
				"It works in the other direction too. A cost you bring down by $1,000 a year can add about the same amount."
			]
		},
		{
			"heading": "What to Do Now",
			"visualsFirst": true,
			"paragraphs": [
				"If a leak pushed up your bill and the water never reached the sewer, you may qualify for a [sewer charge adjustment](https://sanitation.lacity.gov/services/sewer-service-charge). The City asks for requests within 30 days of getting the bill.",
				"Our [utility bill guide](/insights/utility-bill-diligence-la-apartment-owners/) shows how two undetected leaks turned into real money, and what to check each month.",
				"Want to know what today’s costs do to your price? Start with a [free broker opinion of value](/broker-opinion-of-value/).",
				"This article is general information, not legal, tax, insurance or financial advice. Rates are for the City of Los Angeles as of December 28, 2026."
			]
		}
	]
},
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
		takeBoxes: true,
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
				heading: 'An Empty Unit Costs More Than an Increase Earns',
				paragraphs: [
					'At $2,073 a month, one empty month is $2,073. A 3% increase on the same unit adds about $62 a month, or about $746 over a year. If an increase leads a good tenant to leave and the unit sits for a month, it takes nearly three years of that increase to make up the lost rent, before any cleaning, repairs or leasing costs.',
				],
			},
			{
				heading: 'The Legal Limit Is a Ceiling, Not a Target',
				paragraphs: [
					'City of LA rent-stabilized units can go up 3% through June 30, 2027, and buildings covered by AB 1482 can go up 8.7% through July 2027. If a tenant already pays close to market rent, check what similar units nearby are renting for before you send a notice.',
				],
			},
			{
				heading: 'Long-Term Tenants Are a Different Case',
				paragraphs: [
					'Many rent-stabilized units rent for well below the market. Flat market rents don’t close that gap, so the yearly increase still makes sense for many of them. In the City of LA, an RSO increase you skip can’t be added later.',
				],
			},
			{
				heading: 'Buyers Will Look at Today’s Rents',
				paragraphs: [
					'**What We Think It Means** When rents are flat, we think buyers and lenders give less credit for future growth. A clean rent roll, steady collections and controlled expenses do more for your price than a projection.',
				],
			},
			{
				heading: 'What to Do Now',
				visualsFirst: true,
				paragraphs: [
					'Our [rent increase calculator](/rent-increase-calculator/) shows what an increase adds to your income and value, and our [utility bill guide](/insights/utility-bill-diligence-la-apartment-owners/) shows what to check on the cost side.',
					RENT_EMERGENCY_SHORT,
					'Want to know what your building is worth at today’s rents? Start with a [free broker opinion of value](/broker-opinion-of-value/).',
					'This article is general information, not legal, tax or financial advice.',
				],
			},
		],
	},
];

export const newsFaqs: Record<string, { q: string; a: string }[]> = {
'la-apartment-operating-costs-trash-sewer-insurance': [
	{
		"q": "How much is the sewer charge for LA apartment buildings?",
		"a": "It is $10.13 per 100 cubic feet (748 gallons) as of July 1, 2026, up from $5.80 before October 2024. The City’s schedule takes it to $11.01 in July 2027 and $11.96 in July 2028."
	},
	{
		"q": "Why did my LADWP bill go up if I’m using the same amount of water?",
		"a": "The sewer charge is a likely reason. It is on the same bill as your water, and its rate is up 75% since before October 2024. Small buildings on City trash pickup also saw a large trash increase in November 2025. Look at water, sewer and trash as separate lines to see which one changed."
	},
	{
		"q": "How is the sewer charge calculated for an apartment building?",
		"a": "It depends on the building’s size. For five or more units on one water meter, [the City](https://sanitation.lacity.gov/services/sewer-service-charge) multiplies the water used by a set percentage, between 90% and 96%, and then by the sewer rate. For four units or fewer, it uses your water use during the winter rainy season."
	},
	{
		"q": "Can a water leak raise my sewer charge?",
		"a": "Yes. In a building of five or more units, the sewer charge is based on most of the water that goes through the meter, including water that leaks. In a building of four units or fewer, a leak during the winter review period can raise it."
	},
	{
		"q": "Can I get a sewer charge lowered after a leak?",
		"a": "Possibly. The City lists leaks as one reason to ask for a [sewer charge adjustment](https://sanitation.lacity.gov/services/sewer-service-charge). For larger buildings, it applies to a large leak where the water never reached the sewer. Send the request within 30 days of getting the bill."
	},
	{
		"q": "Are LADWP water rates going up in 2027?",
		"a": "Yes, a little. The first-tier rate for apartment buildings goes from $10.885 to $11.243 per 100 cubic feet on January 1, 2027, or 3.3%. LADWP resets its water rates every January and July."
	},
	{
		"q": "How much is the City trash fee for a duplex, triplex or fourplex?",
		"a": "Buildings on City pickup pay [$59.53 a unit each month](https://sanitation.lacity.gov/services/solid-resources-fee). Before November 2025, duplexes paid $36.32 a unit, and triplexes and fourplexes paid $24.33. The fee goes to $60.44 in July 2027, $63.27 in July 2028 and $65.93 in July 2029."
	},
	{
		"q": "Does a 10-unit building pay the City’s $59.53 trash fee?",
		"a": "Usually not. That fee is for buildings on City trash pickup, which are generally four units or fewer. Most buildings of five or more units use a private recycLA hauler. Check your LADWP bill to be sure."
	},
	{
		"q": "What is recycLA?",
		"a": "It is the City of Los Angeles program that assigns private trash haulers to businesses and apartment buildings of five or more units. The city is split into zones, and each zone has one hauler."
	},
	{
		"q": "Will my apartment building’s trash bill go down in 2027?",
		"a": "It could, if you have five or more units and use a recycLA hauler. The City projects lower bills for about 95% of comparable accounts compared with extending the old contracts. It is a projection, not a guarantee."
	},
	{
		"q": "When do the new recycLA trash contracts start?",
		"a": "The current contracts end January 31, 2027. The new service is expected to start between February 1 and April 30, 2027. Save your last few bills so you can compare them with the first new one."
	},
	{
		"q": "Does the California FAIR Plan cover apartment buildings?",
		"a": "Yes. Buildings of up to four units are covered under its dwelling program. Buildings of five or more units are covered under its commercial program, which is priced separately. The 29.1% average increase in October 2026 was for the dwelling program."
	},
	{
		"q": "How much does apartment building insurance cost per unit?",
		"a": "Nationally, it averaged $777 a unit in 2024, up from $502 in 2021, according to National Apartment Association figures. We did not find a reliable 2026 figure for Los Angeles. Your cost depends on the building, so get more than one quote."
	},
	{
		"q": "Can I raise the rent more if I pay the utilities?",
		"a": "Not for rent-stabilized (RSO) units in the City of Los Angeles. The extra increase for owners who pay utilities is gone, and the limit is 3% through June 30, 2027. Our [RSO rent increase guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) covers the rules."
	},
	{
		"q": "How do higher expenses lower the value of an apartment building?",
		"a": "Buyers look at net operating income, which is the rent collected minus the cost to run the building. Divide a new yearly cost by the cap rate to see the effect. At a 6.20% cap rate, $1,000 more a year takes about $16,100 off the value."
	},
	{
		"q": "Which bills will a buyer ask to see when I sell?",
		"a": "Expect to share the last two to three years of income and expenses, along with your utility, insurance and property tax bills. If a cost jumped, be ready to explain why and what you did about it."
	},
	{
		"q": "Do these rates apply outside the City of Los Angeles?",
		"a": "No. The sewer, water and trash rates here are for the City of Los Angeles. Other cities and unincorporated areas of LA County have their own rates and trash systems. The FAIR Plan is statewide."
	}
],
};

export const newsRelated: Record<string, string[]> = {
	'la-apartment-operating-costs-trash-sewer-insurance': ['utility-bill-diligence-la-apartment-owners', 'la-rents-flat-what-it-means-for-apartment-owners', 'la-apartment-market-update-2026-vs-2025-ytd'],
	'new-la-mayor-nithya-raman-what-it-means-for-apartment-owners': ['la-rso-rent-increase-rules-2026-apartment-owners', 'measure-ula-2026-thresholds-selling-la-apartment-building', 'sola-impact-jpmorgan-foreclosure-what-it-means-la-apartments'],
	'la-rents-flat-what-it-means-for-apartment-owners': ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026', 'la-apartment-market-update-2026-vs-2025-ytd'],
};
