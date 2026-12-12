// Vacancy and concessions articles (Dec 2026). Figures: CoStar Los Angeles multifamily report, Dec 12, 2026.
import { RENT_EMERGENCY_SHORT } from './emergencyRentNote';
import type { Post } from './posts';

export const vacancyPosts: Post[] = [
	{
		"slug": "los-angeles-apartment-vacancy-rates-and-rents",
		"author": "troy-lucero",
		"title": "Los Angeles Apartment Vacancy Rates: By Neighborhood and Building Type, Late 2026",
		"seoTitle": "LA Apartment Vacancy Rates by Neighborhood (2026)",
		"description": "LA County apartment vacancy is 5.4% and asking rents are up 0.4% in a year, CoStar reports. See vacancy and rents by neighborhood and building type.",
		"date": "2026-12-12",
		"toc": true,
		"image": {
			"src": "/images/insights/la-apartment-vacancy.webp",
			"alt": "Good news for some LA apartment owners, not for others: vacancy is 5.4% countywide, 9.3% Downtown and 3.0% in South LA",
			"width": 1200,
			"height": 900
		},
		"highlights": [
			"LA County apartment vacancy is 5.4%, and the average asking rent is $2,365, up 0.4% in a year.",
			"Older, lower-cost buildings are 4.6% vacant. Newer high-end buildings are 9.0% vacant.",
			"Neighborhoods range widely: Downtown is 9.3% vacant and South Los Angeles 3.0%.",
			"CoStar forecasts slow improvement: rent growth of about 1.6% in 2027."
		],
		"sections": [
			{
				"heading": "Where the Market Stands",
				"paragraphs": [
					"Los Angeles County apartment rents are close to flat. The average asking rent is $2,365 a month, 0.4% higher than a year ago. After free rent and other concessions, the average is $2,288, up 0.1%.",
					"Vacancy is 5.4%, a little lower than the 5.6% at the end of 2025 and below the national rate of 7.9%. Over the past 12 months, renters filled about 9,300 units while about 8,700 new units were completed.",
					"All figures in this article come from CoStar's Los Angeles multifamily market report dated December 12, 2026. They cover all of LA County, not only the City of Los Angeles."
				]
			},
			{
				"heading": "Vacancy by Building Type",
				"paragraphs": [
					"**Newer buildings** Most new construction is at the upper end, so that is where the empty units are. Many of these buildings offer free rent to fill them.",
					"**Older buildings** Vacancy in 1 and 2 star buildings is 4.6%, close to their long-term average of 4.2%. Demand has held up better here, although slightly more units were vacated than filled over the past year."
				]
			},
			{
				"heading": "Vacancy and Rents by Neighborhood",
				"paragraphs": []
			},
			{
				"heading": "Free Rent and Concessions",
				"paragraphs": [
					"Free rent is common, mostly in newer buildings. Offers of one to two months free on a 12-month lease are typical in many areas, and some Downtown and Santa Monica buildings offer two to three months. Downtown has the largest gap between asking rent and rent after concessions, at 8.7%."
				]
			},
			{
				"heading": "What Comes Next",
				"paragraphs": [
					"The number of units under construction is at its lowest level since 2015. CoStar expects vacancy to stay about where it is in the near term and to ease slowly from mid-2027. Its forecast for average asking rent growth is about 1.6% in 2027 and 1.8% in 2028.",
					"A forecast can be wrong. CoStar points to job losses, including about 60,000 jobs in tech and entertainment since 2023, and to a shrinking population as risks."
				]
			},
			{
				"heading": "What We Think It Means for Owners",
				"paragraphs": [
					"**Look at your own block first** A county average cannot tell you what your unit will rent for. Compare similar units nearby, including any free rent they offer, before you set a price or send an increase.",
					"**Weigh an increase against an empty month** At the older-building average of $1,886, a 3% increase adds about $57 a month, or $679 a year. One empty month costs $1,886.",
					"**Price concessions before you offer them** One month free on a 12-month lease is a discount of about 8%. Sometimes a lower monthly rent is the better trade, and sometimes it is not. See [empty unit, free month or lower rent](/insights/free-month-vs-lower-rent-los-angeles-apartments/) for the math.",
					"**Expect buyers to use today's numbers** When rents are flat, we think buyers give less credit to future increases. Accurate rent rolls, steady collections and controlled expenses matter more.",
					"**Check your rent limit** These are asking rents on available units, not what current tenants pay. City of LA rent-stabilized units can go up 3% through June 30, 2027. Units under the statewide AB 1482 cap can go up 8.7% through July 31, 2027. See [City of LA vs. LA County rent limits](/insights/la-city-vs-la-county-rent-increase-limits/).",
					"Want to know what your building is worth at today's rents? Request a [free broker opinion of value](/broker-opinion-of-value/), or try the [rent increase calculator](/rent-increase-calculator/).",
					"This article is general information, not legal, tax or financial advice.",
					"Source: CoStar Group, Los Angeles multifamily market report, December 12, 2026."
				]
			}
		]
	},
	{
		"slug": "free-month-vs-lower-rent-los-angeles-apartments",
		"author": "troy-lucero",
		"title": "Empty Unit, Free Month or Lower Rent: What Each One Costs an LA Apartment Owner",
		"seoTitle": "Free Month vs. Lower Rent: What LA Owners Should Know",
		"description": "One empty month, one free month and a lower monthly rent cost different amounts. See the math for an LA apartment unit and what rent limits mean for each.",
		"date": "2026-12-12",
		"toc": true,
		"image": {
			"src": "/images/insights/la-free-month-vs-lower-rent.webp",
			"alt": "One empty month can cost a Los Angeles owner almost 3 years of a 3% rent increase",
			"width": 1200,
			"height": 900
		},
		"highlights": [
			"One empty month costs about as much as 33 months of a 3% increase.",
			"A free month and an equal rent cut can cost the same the first year, but not the second.",
			"Under the statewide AB 1482 cap, an accepted concession does not lower the rent your next increase is measured from.",
			"Do not assume the City of LA's rent-control rules treat a free month the same way. Check first."
		],
		"sections": [
			{
				"heading": "What an Empty Month Costs",
				"paragraphs": [
					"Rent you do not collect cannot be made up later. Here is the lost rent at CoStar's average asking rents for LA County, as of December 2026.",
					"These amounts do not include cleaning, repairs, utilities or leasing costs."
				]
			},
			{
				"heading": "Free Month or Lower Rent: A Side-by-Side",
				"paragraphs": [
					"Take a unit you would like to rent for $1,886, with a 12-month lease.",
					"**Year 1** The two cost about the same. One free month on a 12-month lease works out to about 8% off.",
					"**Year 2** The free month ends and the lease rent stays at $1,886. The lower rent stays lower, and every later increase starts from it. In this example the free month comes out about $1,900 ahead after two years.",
					"**The catch** This assumes the tenant stays, pays the full rent and that you can legally raise from $1,886. A tenant who is used to the free month may move out at renewal, and then you face an empty month again."
				]
			},
			{
				"heading": "Lower the Rent or Wait for the Full Price?",
				"paragraphs": [
					"Renting the unit one month late at $1,886 collects $20,746 in the first year. Renting it today at any rent above $1,729 collects more than that in the same year. If a modest cut fills the unit now, it can beat holding out. The trade-off is the lower starting rent in later years."
				]
			},
			{
				"heading": "What Your Rent Limit Does With a Concession",
				"paragraphs": [
					"**Statewide cap (AB 1482)** For covered units, the law leaves out discounts, incentives, concessions and credits the tenant accepted when it sets the rent an increase is measured from. So a free month does not lower that base. The lease must list the monthly rent and the concession separately. See [Civil Code 1947.12](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12).",
					"**City of LA rent-stabilized (RSO) units** We have not confirmed how the City treats a concession when it calculates the allowed increase. Ask the [Los Angeles Housing Department](https://housing.lacity.gov/) or your attorney before you offer a free month on an RSO unit.",
					"**A new tenant** When a tenant leaves voluntarily, you can generally set the starting rent for the next one. Whatever rent you agree to is where that tenancy's future limits begin.",
					RENT_EMERGENCY_SHORT
				]
			},
			{
				"heading": "How This Affects Your Building's Value",
				"paragraphs": [
					"Buyers pay for income. As an illustration, at a 5.5% cap rate, renting one unit for $157 less per month means about $1,900 less income a year, or roughly $34,000 less value. A one-time free month costs you once, though we expect buyers to ask about concessions and to look closely at what you actually collect."
				]
			},
			{
				"heading": "Before You Decide",
				"paragraphs": [
					"Run your own numbers with our [rent increase calculator](/rent-increase-calculator/), or ask for a [free broker opinion of value](/broker-opinion-of-value/). For current vacancy by neighborhood, see [Los Angeles apartment vacancy rates](/insights/los-angeles-apartment-vacancy-rates-and-rents/).",
					"The examples are illustrations. This article is general information, not legal, tax or financial advice.",
					"Sources: CoStar Group, Los Angeles multifamily market report, December 12, 2026 (average asking rents); California Civil Code 1947.12, 1950.5 and 1954.53; California Civil Rights Department, Source of Income Fact Sheet."
				]
			}
		]
	}
];

export const vacancyRelated: Record<string, string[]> = {
	"los-angeles-apartment-vacancy-rates-and-rents": [
		"free-month-vs-lower-rent-los-angeles-apartments",
		"la-city-vs-la-county-rent-increase-limits",
		"la-apartment-market-update-2026-vs-2025-ytd"
	],
	"free-month-vs-lower-rent-los-angeles-apartments": [
		"los-angeles-apartment-vacancy-rates-and-rents",
		"la-city-vs-la-county-rent-increase-limits",
		"la-rso-rent-increase-rules-2026-apartment-owners"
	]
};

export const vacancyFaqs = {
	"los-angeles-apartment-vacancy-rates-and-rents": [
		{
			"q": "What is the apartment vacancy rate in Los Angeles?",
			"a": "5.4% across LA County as of December 2026, according to CoStar."
		},
		{
			"q": "What is the average rent in Los Angeles?",
			"a": "CoStar's average asking rent for LA County is $2,365 a month. Other rent trackers measure different things and report different numbers."
		},
		{
			"q": "Which areas have the lowest vacancy?",
			"a": "Among the larger submarkets, South Los Angeles is at 3.0% and North Hills / Panorama City at 3.5%."
		},
		{
			"q": "Are Los Angeles rents expected to rise in 2027?",
			"a": "CoStar forecasts about 1.6% average asking rent growth. It is a forecast, not a promise."
		},
		{
			"q": "How do I calculate my building's vacancy rate?",
			"a": "Divide the empty units by the total units. One empty unit in an 8-unit building is 12.5%. To see the money side, divide the rent you lost by the rent you could have collected over a year. At $1,886 a unit, two empty months in one of those 8 units is $3,772 out of $181,056, or about 2.1%."
		},
		{
			"q": "What is a good vacancy rate for an LA apartment building?",
			"a": "There is no official number. Compare yourself with your area: the county is at 5.4%, older 1 and 2 star buildings are at 4.6%, and neighborhoods range from 3.0% to 9.3%. In a small building one empty unit moves the percentage a lot, so look at a full year."
		},
		{
			"q": "Are rents going down in Los Angeles?",
			"a": "In some areas, slightly. Countywide, asking rents are up 0.4% over 12 months. They are down in Mid-Wilshire (0.8%), Koreatown (0.6%), Santa Monica and East Hollywood (0.5%), Hollywood (0.3%) and Studio City / North Hollywood (0.2%)."
		},
		{
			"q": "Which LA neighborhoods have the highest vacancy?",
			"a": "Among the larger areas, Downtown at 9.3%, Santa Monica at 7.6% and Hollywood at 6.6%."
		},
		{
			"q": "Does a vacant unit lower my building's value?",
			"a": "Lost rent lowers income, and buyers pay for income. A vacant rent-controlled unit can also be rented again at today's rent in many cases, which some buyers count as upside. It depends on the unit, the rent and how long it has been empty."
		}
	],
	"free-month-vs-lower-rent-los-angeles-apartments": [
		{
			"q": "Is one month free the same as lowering the rent?",
			"a": "In the first year the cost can be the same. After that, a lower rent keeps costing you, while a one-time free month does not."
		},
		{
			"q": "Does a free month lower my legal rent under AB 1482?",
			"a": "No. Accepted concessions are left out of the base for later increases, as long as the unit is covered by that law."
		},
		{
			"q": "Does it lower my rent under City of LA rent control?",
			"a": "We have not confirmed this. Check with the Los Angeles Housing Department or an attorney."
		},
		{
			"q": "How long does it take a 3% increase to make up one empty month?",
			"a": "About 33 months, nearly three years."
		},
		{
			"q": "Can I raise the rent as much as I want for a new tenant?",
			"a": "When a tenant leaves on their own, you can usually set the starting rent. State law does not allow it if you ended the last tenancy with a 30 or 60 day notice or a change in terms, or if serious code violations were left unfixed. City rent control has extra rules after some evictions, and a declared emergency can limit the increase."
		},
		{
			"q": "How much security deposit can I charge in California?",
			"a": "Generally one month's rent. A small landlord (an individual, or an LLC made up only of individuals, with no more than two rental properties and four units in total) may charge two months, but not to a service member."
		},
		{
			"q": "How long do I have to return a security deposit?",
			"a": "21 calendar days after the tenant moves out, with an itemized statement of any deductions."
		},
		{
			"q": "Do I need move-in and move-out photos?",
			"a": "Yes. Take move-in photos for tenancies beginning on or after July 1, 2025. If you deduct for repairs or cleaning, take photos after the tenant leaves, before the work and again after it."
		},
		{
			"q": "Can I turn down a Section 8 applicant to fill the unit faster?",
			"a": "No. California does not let you refuse an applicant for using a voucher. Any income requirement may look only at the tenant's share of the rent."
		},
		{
			"q": "Do I need to provide a stove and refrigerator to a new tenant?",
			"a": "For leases signed, amended or extended on or after January 1, 2026, generally yes. Some housing is exempt. See [our AB 628 article](/insights/ab-628-stove-refrigerator-law-la-apartment-owners/)."
		}
	]
};
