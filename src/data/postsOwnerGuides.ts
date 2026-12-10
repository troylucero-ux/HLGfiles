// Owner guides added Dec 10, 2026 and later. Kept in their own file so posts.ts stays manageable;
// posts.ts spreads these into allPosts, relatedPostSlugs and postFaqs. Same rules as posts.ts:
// facts come from the sources listed in each article, and the FAQs only restate the article text.
import type { Post, PostFaq } from './posts';

export const ownerGuidePosts: Post[] = [
	{
		slug: 'la-city-vs-la-county-rent-increase-limits',
		author: 'troy-lucero',
		title: 'LA County vs. City of LA Rent Increase 2026-2027: Which Limit Applies to Your Building',
		seoTitle: 'LA County vs City of LA Rent Increase 2026-27 Limits',
		description:
			'Unincorporated LA County allows 1.919% (2.919% for small landlords); the City of LA RSO allows 3% through June 2027. How to tell which rules apply.',
		date: '2026-12-10',
		toc: true,
		image: {
			src: '/images/insights/la-city-vs-la-county-rent-increase.webp',
			alt: 'Graphic: from July 1, 2026 to June 30, 2027, the City of Los Angeles RSO allows a 3% increase, unincorporated LA County allows 1.919% (2.919% for qualifying small landlords), and AB 1482 allows 8.7% for covered newer buildings.',
			width: 1200,
			height: 900,
		},
		highlights: [
			'A Los Angeles mailing address does not tell you which rent law applies. The City of LA, unincorporated LA County and other cities each have their own rules.',
			'From July 1, 2026 to June 30, 2027, City of LA RSO units can go up 3%. Covered units in unincorporated LA County can go up 1.919%, or 2.919% for qualifying small landlords.',
			'The cutoff dates differ: the City’s RSO covers buildings from October 1, 1978 or earlier, and the County’s rent limit covers buildings from February 1, 1995 or earlier.',
			'Newer buildings in either place usually fall under the statewide AB 1482 cap, 8.7% for increases from August 1, 2026.',
		],
		sections: [
			{
				heading: 'Why Your Address Is Not Enough',
				paragraphs: [
					'Many apartment buildings with a “Los Angeles” mailing address are not in the City of Los Angeles. Some sit in another city, such as Inglewood or Culver City. Others are in unincorporated LA County, which means no city governs them and the County acts as the local government.',
					'That matters for rent. The City of Los Angeles has its Rent Stabilization Ordinance (RSO). Unincorporated LA County has its own Rent Stabilization and Tenant Protections Ordinance, in Chapter 8.52 of the County Code, run by the Department of Consumer and Business Affairs (DCBA). The two have different percentages, different building cutoff dates, different registries and different fees.',
					'The County says it has more than 120 unincorporated areas with about 1 million residents, roughly one in ten County residents. Examples close to the City include East Los Angeles, Florence-Firestone, Willowbrook, Athens-Westmont, Lennox, View Park-Windsor Hills, Ladera Heights, Marina del Rey, Walnut Park and Altadena.',
				],
			},
			{
				heading: 'How to Check Which Rules Apply',
				paragraphs: [
					'Start with the jurisdiction, then check the building. These official tools take a few minutes.',
					'Is it in a city or unincorporated? The County’s rent program points owners to the [District Map Look Up By Address](https://lavote.net/apps/precinctsmaps) tool. The County’s [Z-Net map](https://lacounty.maps.arcgis.com/apps/webappviewer/index.html?id=7700eea9d54d46b18efb615f86cba25c) also shows city boundaries and unincorporated areas.',
					'City of Los Angeles. Enter the address in [ZIMAS](https://zimas.lacity.org/) and open the Housing tab, which shows whether the property is subject to the RSO.',
					'Unincorporated LA County. Search the address or parcel number (APN) in the County’s [Rent Registry](https://www.rentregistry.dcba.lacounty.gov/), which shows how the property is covered.',
					'Another city. If the property is in a different city, check that city’s own rules. Several cities in LA County have their own rent limits, covered further down.',
				],
			},
			{
				heading: 'City of Los Angeles: The RSO Limit Is 3%',
				paragraphs: [
					'The Los Angeles Housing Department (LAHD) says the allowable increase for RSO units is 3% from July 1, 2026 through June 30, 2027, the same as the year before.',
					'Which buildings. LAHD says the RSO generally covers rental units first built on or before October 1, 1978, including apartments, duplexes, two or more houses on one parcel, and accessory dwelling units.',
					'The formula. Since February 2, 2026, LAHD says the formula is based on 90% of the average Consumer Price Index, with a floor of 1% and a ceiling of 4%. Under the old rules, the floor was 3% and the ceiling was 8%. Also since February 2, 2026, no extra percentage may be added for utilities or for an added dependent.',
					'Timing and notice. One increase every 12 months, with at least 30 days’ written notice for an increase of 10% or less.',
					'Registration. LAHD lists annual fees of $38.75 per unit for the RSO and $67.94 per unit for the Systematic Code Enforcement Program (SCEP), due by the end of February. Half of each fee can be passed on to the tenant in monthly amounts. Our [RSO rent increase guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) covers skipped years, deposits, vacancies and City-approved increases.',
				],
			},
			{
				heading: 'Unincorporated LA County: 1.919%, or 2.919% for Small Landlords',
				paragraphs: [
					'DCBA’s bulletin sets three figures for July 1, 2026 through June 30, 2027: 1.919% for most covered units, 2.919% for a qualifying small property landlord, and 3.919% for a qualifying luxury unit. For July 1, 2025 through June 30, 2026, the figures were 1.930%, 2.930% and 3.930%.',
					'Which buildings. The rent limit applies to properties with two or more units whose certificate of occupancy was issued on or before February 1, 1995. Newer units, and units that can be sold on their own such as houses and condos, get the County’s eviction protections but not its rent limit.',
					'The formula. The County Code sets the increase at 60% of the change in the local Consumer Price Index, capped at 3%. There is no floor, which is why the figure can land below 2%.',
					'Small property landlords. The extra 1% is available only if the owner qualifies and self-certifies with the County every year, and the notice to the tenant says so. The bulletin says an owner qualifies with a Homeowners’ Property Tax Exemption on the property, with one property of no more than 10 units, or with no more than three properties totaling no more than 10 units, counting properties outside LA County.',
					'Luxury units. The bulletin defines these as units with two bedrooms or fewer, in a building of 25 or more units, that rented for at least $4,000 a month as of September 11, 2018.',
					'Registration comes first. The County Code allows a rent increase only once the unit is registered, the annual fee is paid and the owner is in compliance. DCBA lists the fee at $90 per fully covered unit and $30 per unit covered only by the eviction rules, due September 30 each year.',
					'Timing and notice. One increase per 12 months, with at least 30 days’ written notice. An increase you skip cannot be added later in the same tenancy, and after a voluntary move-out or an at-fault eviction, the County Code lets the owner set the next tenant’s rent.',
				],
			},
			{
				heading: 'Newer Buildings: The AB 1482 Statewide Cap',
				paragraphs: [
					'Buildings outside both local rent limits usually fall under California’s Tenant Protection Act, AB 1482 (Civil Code section 1947.12). The cap is 5% plus the change in the cost of living, or 10%, whichever is lower. The Attorney General lists 8.7% for the Los Angeles area for increases from August 1, 2026 through July 31, 2027, and 8.0% for the year before.',
					'AB 1482 does not apply to housing first occupied within the past 15 years, a window that rolls forward each year, or to some houses and condos when the owner gives the required notice. Our [AB 1482 guide](/insights/ab-1482-rent-cap-2026/) explains the exemptions.',
					'The different cutoff dates create a gap worth knowing. A building finished in 1985 inside the City of LA is not under the RSO, so AB 1482 usually applies. The same building in unincorporated LA County is under the County’s 1.919% limit.',
					'In the City of Los Angeles, non-RSO units are also covered by the Just Cause Ordinance, which limits evictions but does not cap rent. State law requires 90 days’ notice for an increase of more than 10% within 12 months.',
				],
			},
			{
				heading: 'Side by Side: City of LA vs. Unincorporated LA County',
				paragraphs: [
					'Here are the main differences for July 1, 2026 through June 30, 2027. Each program has more detail and exceptions, so use this as a starting point and confirm with the agency before you serve a notice.',
				],
			},
			{
				heading: 'Other Cities in LA County Set Their Own Limits',
				paragraphs: [
					'Neither the City nor the County rules apply inside other cities. Santa Monica, West Hollywood, Beverly Hills, Culver City, Inglewood, Pasadena, Baldwin Park, Bell Gardens, Maywood, Cudahy, Huntington Park and Pomona are among the cities in LA County with their own rent rules, each with its own percentage, dates and coverage.',
					'The California Attorney General keeps a [chart of local rent caps](https://oag.ca.gov/rentcaps). Our [rent increase calculator](/rent-increase-calculator/) covers the City of LA, the statewide cap, Santa Monica, Pasadena and West Hollywood.',
				],
			},
			{
				heading: 'What It Means When You Sell',
				paragraphs: [
					'Buyers price a building on the rents in place and on how fast the law lets those rents grow. A 3% City limit and a 1.919% County limit lead to different projections for buildings that otherwise look alike, and a buyer who assumes the wrong one will price the building wrong.',
					'Expect a buyer to check the jurisdiction, the registration status and the rent increase history. An unregistered County unit, or increases that went above the allowed amount, can turn into a credit or a lower price late in escrow. Pull your registration records and past notices before you list. Our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/) covers what buyers ask for.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you own a building in the City or in unincorporated LA County and want to know what it is worth under the rules that actually apply, start with a free [Broker Opinion of Value](/contact/?intent=bov) or the [property value calculator](/property-value/).',
					'This article is general information, not legal advice. Rent rules and fees change, so please confirm the current figures with LAHD, DCBA or an attorney before you serve any notice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LA County DCBA: Rent Increase Bulletin, July 1, 2026 to June 30, 2027 (revised March 2, 2026)](https://dcba.lacounty.gov/wp-content/uploads/2026/03/Rent-Increase-Bulletin-RSTPO-June2026-July2027.pdf)',
					'[LA County DCBA: Rent Stabilization Program](https://dcba.lacounty.gov/rentstabilizationprogram/)',
					'[LA County DCBA: Rent Registry](https://dcba.lacounty.gov/rentregistry/)',
					'[LA County Code, Chapter 8.52: Rent Stabilization and Tenant Protections](https://library.municode.com/ca/los_angeles_county/codes/code_of_ordinances?nodeId=TIT8COPRBUWARE_DIV3HO_CH8.52RESTTEPR)',
					'[LA County: Unincorporated Areas](https://lacounty.gov/muas/)',
					'[LAHD: Renter Protections](https://housing.lacity.gov/renter-protections-2)',
					'[LAHD: RSO Overview](https://housing.lacity.gov/residents/renters/rso-overview)',
					'[LAHD: Billing Fee Schedule](https://housing.lacity.gov/rental-property-owners/billing-fee-schedule)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[California Civil Code section 827 (notice of rent increase)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827)',
					'[California Attorney General: Rent Caps](https://oag.ca.gov/rentcaps)',
				],
			},
		],
	},
	{
		slug: 'prop-13-property-taxes-california-apartment-owners',
		author: 'troy-lucero',
		title: 'Prop 13 Explained for Rental Property and Apartment Owners: How Your Tax Is Calculated, and the Fights Over It',
		seoTitle: 'Prop 13 Explained for Rental Property and Apartment Owners',
		description:
			'How Prop 13 sets the property tax on rental property: 1% of assessed value, up to 2% a year, reset on sale. What triggers reassessment, split roll, and both sides.',
		date: '2026-12-10',
		toc: true,
		image: {
			src: '/images/insights/prop-13-property-taxes.webp',
			alt: 'Graphic: under Prop 13, the base property tax is 1% of assessed value, assessed value can rise no more than 2% a year, and it resets to market value when a building sells.',
			width: 1200,
			height: 900,
		},
		highlights: [
			'Prop 13 limits the base property tax to 1% of a property’s assessed value. Voter-approved bonds and local assessments are added on top; LA County says the total rate in most of the county does not exceed 1.25%.',
			'Your assessed value starts at what you paid and can rise no more than 2% a year, even if market values rise much faster. It resets when the property sells or when new construction is added.',
			'Since February 16, 2021, an apartment building passed to your children is reassessed at market value. The old parent-child exclusion now covers only a family home.',
			'Split roll, a plan to tax commercial property at market value, failed in 2020 by about 52% to 48% and did not reach housing. Supporters credit Prop 13 with predictable taxes; critics point to lock-in and unequal bills.',
		],
		sections: [
			{
				heading: 'What Is Prop 13?',
				paragraphs: [
					'Proposition 13 is an amendment to the California Constitution that voters approved on June 6, 1978, with 64.8% of the vote. It was led by Howard Jarvis and Paul Gann, and it is still the foundation of every property tax bill in the state.',
					'In plain terms, it does three things. It limits the general property tax rate to 1% of a property’s assessed value. It sets that assessed value at what the property was worth when you bought it, or when it was built, instead of what it is worth today. And it lets the assessed value grow by no more than 2% a year while you own it.',
					'Before Prop 13, county assessors could revalue property every year at market value, and tax rates were set locally. Rising values in the 1970s meant rising bills, which is what drove the vote.',
				],
			},
			{
				heading: 'How Your Property Tax Is Calculated',
				paragraphs: [
					'**Step 1: The Starting Value** When you buy a building, its assessed value is reset to the purchase price. That becomes your “base year value.” For property owned since before Prop 13, the base is its 1975-76 value.',
					'**Step 2: The Yearly Increase** Each year the assessed value can rise by the rate of inflation or 2%, whichever is lower. The State Board of Equalization (BOE) publishes the factor every year. For 2026-27 it is the full 2%, because California inflation was about 3.3%. It has been lower: in 2010-11 assessed values actually went down 0.237%, and in 2021-22 they rose just 1.036%.',
					'**Step 3: The Tax** Multiply the assessed value by 1%, then add the voter-approved bond rate and any direct assessments for your area.',
					'**An Example** Say you bought a building for $2,000,000. The 1% base tax is $20,000 in the first year. If the assessed value rises the full 2% every year, after 10 years it is about $2,437,989 and the base tax is about $24,380. That is true even if the building is now worth $3,000,000. When you sell for $3,000,000, the buyer’s base tax starts at $30,000.',
					'If market values fall below your assessed value, you are not stuck with the higher number. Under Proposition 8, also passed in 1978, the assessor enrolls the lower market value temporarily and reviews it each year. When the market recovers, the value can rise more than 2% in a year, but never above your original base plus the yearly increases.',
				],
			},
			{
				heading: 'Why Does My Neighbor Pay Less Property Tax?',
				paragraphs: [
					'Because under Prop 13 your tax depends on when you bought, not on what the property is worth today. Two identical buildings on the same street can carry very different assessed values.',
					'Using the example above: the owner who bought for $2,000,000 ten years ago has an assessed value of about $2,437,989 and a base tax of about $24,380. A neighbor who buys an identical building today for $3,000,000 pays a base tax of $30,000, about 23% more, for the same property. The longer an owner holds, the wider that gap usually gets.',
					'This is legal and by design. The U.S. Supreme Court upheld it in 1992, as covered below. If you think your assessed value is above what your property is worth today, you can ask the Assessor for a decline-in-value review under Proposition 8.',
				],
			},
			{
				heading: 'What Gets Added on Top of the 1%',
				paragraphs: [
					'The 1% is the floor, not the whole bill. Voter-approved bonds, such as school and city bonds, add a separate rate on top. Statewide, the Legislative Analyst’s Office (LAO) estimated that voter-approved debt adds about 0.1% on average. LA County’s Auditor-Controller says the total rate in most of the county does not exceed 1.25%.',
					'Direct assessments and special taxes are listed separately on the bill. Examples are parcel taxes, lighting and sewer charges, and Mello-Roos taxes in some newer areas. Because these are flat charges or tied to specific districts, two buildings with the same assessed value can get different bills.',
					'Prop 13 also made it harder to raise local taxes. Special taxes need a two-thirds vote of the local electorate. Later measures built on that: Proposition 218 (1996) wrote voter-approval rules into the constitution and limited property-related fees, and Proposition 26 (2010) treated some fees as taxes that need voter approval.',
				],
			},
			{
				heading: 'What Resets Your Assessed Value',
				paragraphs: [
					'A sale. Buying a building resets the assessed value to the purchase price as of the date of the change. In LA County, the property is reassessed as of the first of the month after the sale, and the County sends a supplemental tax bill for the difference, prorated to June 30. A purchase between January 1 and May 31 brings two supplemental bills. The County says owners usually pay these directly, not through a lender’s impound account, so budget for them.',
					'A partial sale. If only part of the ownership changes hands, only that part is reassessed. The BOE’s example: when one of two equal co-owners sells their half, the Assessor reassesses 50% of the property at market value, and the other 50% keeps its old base. Buying out a partner works the same way.',
					'New construction. Only the new part gets a new value; the existing building keeps its base. An accessory dwelling unit (ADU) added to an apartment lot, for example, is assessed as new construction, and the rest of the property is not reassessed.',
					'Changes inside an LLC or partnership. Selling interests in the entity that owns a building can also count as a change in ownership. Under Revenue and Taxation Code section 64(c), if one person or entity gains more than 50% control, all of the entity’s property is reassessed. Under section 64(d), if more than 50% of the original co-owners’ interests transfer, added up over time, the property they originally put into the entity is reassessed. The BOE requires a Statement of Change in Control and Ownership (form BOE-100-B) within 90 days, with a penalty for not filing.',
					'These rules are technical, and the cumulative counting surprises people. Talk to a tax attorney or CPA before you restructure ownership, add partners or buy out a co-owner.',
				],
			},
			{
				heading: 'What Does Not Trigger a Reassessment',
				paragraphs: [
					'Not every deed or title change counts as a change in ownership. Under the BOE’s property tax rules, these are generally not reassessed:',
					'Transfers between spouses, and between registered domestic partners.',
					'Moving the building into your own revocable living trust. Watch the later step: when the trust becomes irrevocable, usually at death, that is a change in ownership unless an exclusion applies, such as the trustor remaining the sole present beneficiary.',
					'Moving the building into an LLC or partnership you own in exactly the same percentages, called a proportional interest transfer. The catch: the owners become “original co-owners,” and if more than 50% of their interests later transfer, added up over time, the property is reassessed.',
					'Refinancing. Recording a deed of trust or other loan security does not change ownership.',
					'Correcting a name or a mistake on the title, perfecting title, or substituting a trustee.',
					'Adding someone as a joint tenant when you stay on title as a joint tenant yourself.',
					'Each exclusion has conditions and some require a claim or filing. Confirm with the County Assessor, a tax attorney or a CPA before you record anything.',
				],
			},
			{
				heading: 'Passing a Building to Your Children: Prop 58, Prop 193 and Prop 19',
				paragraphs: [
					'For years, family transfers could keep the low tax base. Proposition 58 (1986) excluded parent-to-child transfers of a principal residence, plus the first $1 million of assessed value of other property for each parent. Proposition 193 (1996) extended that to grandchildren whose parents had died.',
					'Proposition 19, approved by voters in November 2020, changed that for transfers on or after February 16, 2021. The exclusion now covers only a family home or family farm that the child makes their principal residence, and only up to a value limit (the base plus $1,044,586 for transfers from February 16, 2025 to February 15, 2027). The BOE says a rental home would not qualify. In practice, an apartment building passed to children today is reassessed at market value.',
					'Prop 19 also lets homeowners who are 55 or older, severely disabled, or victims of a wildfire or natural disaster carry the taxable value of their principal residence to a replacement home anywhere in California, bought within two years of the sale. Owners 55 and older or severely disabled can do this up to three times, and a more expensive replacement has the difference added. This applies only to a principal residence, so it does not help with an apartment building held as a rental.',
					'That can change the math on holding a building for the next generation. Our guide to [inheriting an apartment building in Los Angeles](/insights/inherited-apartment-building-los-angeles-what-to-do/) covers the decisions heirs face.',
				],
			},
			{
				heading: 'Giving a Building Away vs. Leaving It to Heirs: The Income Tax Side',
				paragraphs: [
					'Property tax is only half the picture when you pass a building on. Federal income tax rules treat a gift during your lifetime very differently from an inheritance.',
					'A gift keeps your basis. Under Internal Revenue Code section 1015, a child who receives a building as a gift generally takes over your adjusted basis, meaning what you paid plus improvements, minus the depreciation you claimed. If they sell, they can owe capital gains tax on the full gain since you bought, and depreciation recapture too.',
					'An inheritance usually steps up. Under section 1014, property received from someone who has died generally gets a new basis equal to its fair market value on the date of death. Federal law also says depreciation recapture does not apply to a transfer at death. An heir who sells soon after may owe little or no capital gains tax.',
					'Put together: since Prop 19, an apartment building passed to children is reassessed either way, but leaving it through your estate can avoid a large income tax bill that a lifetime gift would carry. Estate planning has other factors, so work through it with a CPA and an estate attorney. Our [capital gains and depreciation guide](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) explains basis and recapture in more detail.',
				],
			},
			{
				heading: 'Why Prop 13 Matters When You Buy or Sell an Apartment Building',
				paragraphs: [
					'For an owner, Prop 13 makes the biggest fixed expense predictable. Your tax can rise no more than about 2% a year, plus any changes in bonds and assessments, which makes long-term budgets and rent planning easier.',
					'For a buyer, the tax starts over. A building owned for 25 years may show a property tax line that is a fraction of what the next owner will pay. Buyers and lenders underwrite the tax at the purchase price, not the seller’s bill, so the net operating income they use is lower than the seller’s own statement shows. Expect that adjustment in every offer.',
					'When you value a long-held building, start from expenses as a buyer will see them. Our guide to [how to value an apartment building in Los Angeles](/insights/how-to-value-an-apartment-building-in-los-angeles/) shows how buyers rebuild the numbers.',
				],
			},
			{
				heading: 'How Other States Tax Property Every Year',
				paragraphs: [
					'Most states do not work like California. They revalue property regularly at market value, so the tax bill rises and falls with the market, and owners often file appeals to push values down.',
					'Texas values property at market value as of January 1. The law requires reappraisal at least once every three years, and many appraisal districts do it every year. For 2026, increases on non-homestead property worth up to $5,320,000, which includes many apartment buildings, are capped at 20% a year, under a temporary limit set to expire at the end of 2026. Owners who disagree file protests with an appraisal review board.',
					'Florida assesses property every year at “just value.” Increases on a homesteaded home are capped at 3% or inflation, whichever is lower, and increases on other property, including apartment buildings, are capped at 10% a year for most taxes, but not school taxes. A sale, or a change in control of the owning entity, resets the value to market. Florida voters approved a constitutional amendment on property taxes in November 2026, so check the current rules.',
					'Washington revalues property every year at 100% of market value, with no cap on the value itself. Instead, each taxing district’s total levy can grow by only 1% a year. Cook County, Illinois, which includes Chicago, reassesses on a three-year cycle, one third of the county each year.',
					'For an apartment owner, the difference is budgeting. In a yearly-reassessment state, a strong year for values can mean a much higher tax bill the next year, whether or not rents kept up.',
				],
			},
			{
				heading: 'Challenges to Prop 13 Over the Years',
				paragraphs: [
					'In court. In Nordlinger v. Hahn (1992), the U.S. Supreme Court upheld Prop 13, ruling 8 to 1 that taxing neighbors differently based on when they bought does not violate equal protection.',
					'Split roll: Proposition 15 (2020). The best-known challenge was “split roll,” which would tax commercial and industrial property at market value while leaving homes under Prop 13. Proposition 15 would have reassessed commercial and industrial property regularly, but exempted owners with $3 million or less of such property in California in total. The LAO said housing, including rental housing, would continue to be taxed on its purchase price, and estimated the measure would raise $6.5 billion to $11.5 billion a year. It failed on November 3, 2020, with 48.0% yes and 52.0% no.',
					'Other ballot fights. In 2024, Proposition 5, which would have let local housing and infrastructure bonds pass with 55% instead of two-thirds, failed with about 45% yes. The same year, the California Supreme Court removed the Taxpayer Protection Act, a measure backed by Prop 13’s supporters to tighten tax and fee rules, from the ballot as an improper revision of the constitution.',
					'No split-roll measure was on the November 2026 ballot. The Howard Jarvis Taxpayers Association, Prop 13’s main defender, has warned that the idea is coming back, so it is worth watching.',
				],
			},
			{
				heading: 'The Case for Prop 13',
				paragraphs: [
					'Supporters, led by the Howard Jarvis Taxpayers Association, say Prop 13 gives owners predictable taxes, so retirees and long-time owners are not taxed out of property they already own. They argue that stable taxes for rental owners ease pressure on rents, that the 1% limit replaced a statewide average rate of 2.67%, and that the voter-approval rules keep local tax growth in check while still giving local governments a stable, growing revenue base.',
					'It remains popular. In a 2018 Public Policy Institute of California survey, 57% of adults and 65% of likely voters called Prop 13 mostly a good thing.',
				],
			},
			{
				heading: 'The Case Against Prop 13',
				paragraphs: [
					'Critics, including the California Budget & Policy Center and the backers of Proposition 15, raise several objections. Many of the figures they cite come from the LAO’s 2016 review of common claims about Prop 13.',
					'Lock-in. Because selling resets the tax, owners have a reason to hold. The LAO found that the share of properties changing hands each year fell from 16% in 1977-78 to 5% in 2014-15.',
					'Unequal bills. Similar properties can pay very different taxes depending on when they were bought. In LA County in 2015, the LAO found recently bought commercial property paid about $2.69 per square foot in tax, against about $1.18 for property owned 10 years or more.',
					'Less local money, more fees. Critics say Prop 13 shifted local governments toward sales taxes, fees and state funding. The LAO found development fees have risen about 150% since 1991, and that about two-thirds of homeowners’ tax savings go to households earning more than $80,000.',
					'Businesses vs. homeowners. Critics argue commercial owners can more easily avoid reassessment through how ownership is structured. The evidence on whether the tax burden has shifted to homeowners is mixed: the LAO found homeowners’ share rose from 34% in 1979-80 to about 37% in 2015-16, but said Prop 13 likely did not cause the increase.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you have owned your building for a long time, a buyer’s tax at today’s price is one of the biggest changes in how the building’s income will look. We can show you how buyers will underwrite it. Start with a free [Broker Opinion of Value](/contact/?intent=bov) or the [property value calculator](/property-value/).',
					'This article is general information, not tax or legal advice. Please confirm how these rules apply to your property with a CPA, tax attorney or the County Assessor.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LA County Auditor-Controller: 2025-2026 Taxpayers’ Guide](https://auditor.lacounty.gov/wp-content/uploads/2026/05/2025-2026-Taxpayers-Guide.pdf)',
					'[UC Law SF California Ballot Propositions: Proposition 13 (1978)](https://repository.uclawsf.edu/ca_ballot_props/850)',
					'[Legislative Analyst’s Office: Understanding California’s Property Taxes (2012)](https://lao.ca.gov/reports/2012/tax/property-tax-primer-112912.aspx)',
					'[Legislative Analyst’s Office: Common Claims About Proposition 13 (2016)](https://lao.ca.gov/Publications/Report/3497)',
					'[State Board of Equalization: Letter to Assessors 2026/002, inflation factor for 2026-27](https://www.boe.ca.gov/proptaxes/pdf/lta26002.pdf)',
					'[State Board of Equalization: Decline in Value (Proposition 8)](https://www.boe.ca.gov/proptaxes/decline-in-value/)',
					'[State Board of Equalization: Legal Entity Ownership Program](https://boe.ca.gov/proptaxes/leopcio.htm)',
					'[State Board of Equalization: Propositions 58 and 193](https://www.boe.ca.gov/proptaxes/faqs/propositions58.htm)',
					'[State Board of Equalization: Proposition 19](https://www.boe.ca.gov/prop19/)',
					'[State Board of Equalization: Letter to Assessors 2021/019, Proposition 19 base year value transfers](https://www.boe.ca.gov/proptaxes/pdf/lta21019.pdf)',
					'[State Board of Equalization: Change in Ownership FAQ](https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm)',
					'[State Board of Equalization: Property Tax Rule 462.040 (joint tenancies)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_040.pdf)',
					'[State Board of Equalization: Property Tax Rule 462.160 (trusts)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_160.pdf)',
					'[State Board of Equalization: Property Tax Rule 462.180 (legal entities)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_180.pdf)',
					'[State Board of Equalization: Property Tax Rule 462.220 (spouses and registered domestic partners)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_220.pdf)',
					'[State Board of Equalization: Property Tax Rule 462.240 (other exclusions)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_240.pdf)',
					'[26 U.S.C. section 1014 (basis of property acquired from a decedent)](https://www.law.cornell.edu/uscode/text/26/1014)',
					'[26 U.S.C. section 1015 (basis of property acquired by gift)](https://www.law.cornell.edu/uscode/text/26/1015)',
					'[26 U.S.C. section 1250 (depreciation recapture; transfers at death)](https://www.law.cornell.edu/uscode/text/26/1250)',
					'[IRS Publication 551: Basis of Assets](https://www.irs.gov/publications/p551)',
					'[LA County Treasurer and Tax Collector: Supplemental Secured Property Tax](https://www.propertytax.lacounty.gov/Home/SupplementalSecuredProperty)',
					'[Legislative Analyst’s Office: Local Taxes and Voter Approval (2014)](https://lao.ca.gov/reports/2014/finance/local-taxes/voter-approval-032014.aspx)',
					'[Legislative Analyst’s Office: Proposition 15 (2020)](https://www.lao.ca.gov/BallotAnalysis/Proposition?number=15&year=2020)',
					'[Nordlinger v. Hahn, 505 U.S. 1 (1992)](https://www.law.cornell.edu/supremecourt/text/505/1)',
					'[CalMatters: California Supreme Court removes tax measure from 2024 ballot](https://calmatters.org/politics/2024/06/california-taxes-supreme-court-ballot/)',
					'[CalMatters: November 2026 California proposition results](https://calmatters.org/politics/elections/2026/11/california-election-result-propositions/)',
					'[Texas Comptroller: Valuing Property](https://comptroller.texas.gov/taxes/property-tax/valuing-property.php)',
					'[Florida Statutes section 193.155 (homestead assessments)](https://www.flsenate.gov/Laws/Statutes/2024/193.155)',
					'[Florida Statutes section 193.1555 (non-homestead assessments)](https://www.flsenate.gov/Laws/Statutes/2024/193.1555)',
					'[Washington Department of Revenue: How the 1% Levy Limit Works](https://dor.wa.gov/forms-publications/publications-subject/tax-topics/property-tax-how-1-property-tax-levy-limit-works)',
					'[Cook County Assessor: Valuation Reports](https://www.cookcountyassessoril.gov/valuation-reports)',
					'[Howard Jarvis Taxpayers Association: Benefits of Proposition 13 (advocacy)](https://www.hjta.org/propositions/proposition-13/benefits-proposition-13/)',
					'[California Budget & Policy Center: Commercial Property Taxes and Prop 15 (advocacy)](https://calbudgetcenter.org/resources/understanding-inequitable-taxes-on-commercial-properties-and-prop-15/)',
					'[Public Policy Institute of California: Proposition 13, 40 Years Later](https://www.ppic.org/publication/proposition-13-40-years-later/)',
				],
			},
		],
	},
];

export const ownerGuideRelated: Record<string, string[]> = {
	'prop-13-property-taxes-california-apartment-owners': ['how-to-value-an-apartment-building-in-los-angeles', 'inherited-apartment-building-los-angeles-what-to-do', 'capital-gains-depreciation-recapture-selling-la-apartment-building'],
	'la-city-vs-la-county-rent-increase-limits': ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026', 'selling-la-apartment-building-with-tenants-rent-control'],
};

export const ownerGuideFaqs: Record<string, PostFaq[]> = {
	'prop-13-property-taxes-california-apartment-owners': [
		{
			q: 'What is Prop 13 in simple terms?',
			a: 'Proposition 13, approved by California voters in 1978, limits the general property tax to 1% of a property’s assessed value. The assessed value starts at the purchase price and can rise no more than 2% a year, or the rate of inflation if lower, until the property sells or new construction is added.',
		},
		{
			q: 'How is property tax calculated on an apartment building in Los Angeles?',
			a: 'Multiply the assessed value by 1%, then add the voter-approved bond rate and any direct assessments for the area. LA County’s Auditor-Controller says the total rate in most of the county does not exceed 1.25%. The assessed value is the purchase price, increased by up to 2% a year.',
		},
		{
			q: 'Does selling an apartment building reset the property tax?',
			a: 'Yes. A sale resets the assessed value to the purchase price. In LA County the buyer also gets a supplemental tax bill for the difference, prorated to June 30, which owners usually pay directly rather than through a lender’s impound account.',
		},
		{
			q: 'Can I pass my apartment building to my children without a reassessment?',
			a: 'Not anymore. Since February 16, 2021, Proposition 19 limits the parent-child exclusion to a family home or farm that the child uses as a principal residence, up to a value limit. The State Board of Equalization says a rental home would not qualify, so an apartment building passed to children is reassessed.',
		},
		{
			q: 'What is split roll, and would it affect apartment buildings?',
			a: 'Split roll means taxing commercial and industrial property at market value while homes stay under Prop 13. The 2020 version, Proposition 15, failed with 48.0% yes and 52.0% no. The Legislative Analyst’s Office said housing, including rental housing, would have continued to be taxed on its purchase price.',
		},
		{
			q: 'Why does my neighbor pay less property tax than I do?',
			a: 'Under Prop 13, the tax is based on the purchase price plus at most 2% a year, not on today’s value. A neighbor who bought years ago usually has a much lower assessed value than someone who bought an identical property recently, so they pay less for the same kind of property.',
		},
		{
			q: 'Does putting my apartment building in a living trust or LLC trigger reassessment?',
			a: 'Generally not, if you move it into your own revocable trust or into an LLC you own in exactly the same percentages. But a trust becoming irrevocable can count as a change in ownership, and LLC owners become original co-owners, so a later cumulative transfer of more than 50% of their interests triggers reassessment. Confirm with the Assessor or a tax attorney first.',
		},
		{
			q: 'Is it better to gift an apartment building or leave it in an estate?',
			a: 'For income tax, they differ. A gift generally keeps the owner’s adjusted basis, so the recipient can owe capital gains tax and depreciation recapture on a sale. An inherited building generally gets a basis equal to its value at death, and recapture does not apply to a transfer at death. Since Prop 19, the building is reassessed for property tax either way. Get advice from a CPA and estate attorney.',
		},
		{
			q: 'Does adding an ADU raise my property tax?',
			a: 'Only the new construction is added at its own value. The existing building keeps its base year value, so the rest of the property is not reassessed.',
		},
	],
	'la-city-vs-la-county-rent-increase-limits': [
		{
			q: 'How much can I raise the rent in unincorporated LA County in 2026?',
			a: 'From July 1, 2026 to June 30, 2027, covered units in unincorporated LA County can go up 1.919%. A qualifying small property landlord who self-certifies with the County can raise rents 2.919%, and qualifying luxury units 3.919%, according to the County’s bulletin.',
		},
		{
			q: 'How much can I raise the rent in the City of Los Angeles in 2026?',
			a: 'For units under the City’s Rent Stabilization Ordinance, the allowable increase is 3% from July 1, 2026 to June 30, 2027, according to LAHD. Since February 2, 2026, no extra percentage may be added for utilities.',
		},
		{
			q: 'How do I know if my building is in the City of LA or unincorporated LA County?',
			a: 'A mailing address is not enough. Use the County’s District Map Look Up By Address tool or its Z-Net map to see whether the property is in a city or unincorporated. For City of LA properties, ZIMAS shows RSO status under the Housing tab; for County properties, search the County’s Rent Registry.',
		},
		{
			q: 'Which buildings are covered by LA County rent control?',
			a: 'The County’s rent limit applies to unincorporated properties with two or more units whose certificate of occupancy was issued on or before February 1, 1995. Newer units, and houses and condos that can be sold separately, get the County’s eviction protections but not its rent limit.',
		},
		{
			q: 'Who counts as a small property landlord in LA County?',
			a: 'The County’s bulletin says an owner qualifies with a Homeowners’ Property Tax Exemption on the property, with one property of no more than 10 units, or with no more than three properties totaling no more than 10 units, including properties outside LA County. The owner must self-certify every year and say so in the rent increase notice.',
		},
		{
			q: 'What if my building is not under the RSO or County rent control?',
			a: 'It usually falls under the statewide AB 1482 cap, which the Attorney General lists at 8.7% for the Los Angeles area for increases from August 1, 2026 through July 31, 2027. Housing first occupied within the past 15 years is exempt, as are some houses and condos.',
		},
	],
};
