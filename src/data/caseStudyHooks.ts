// The line each story leads with on /case-studies/: one figure, what it means, and what stood in the way. Every word comes from the
// matching case study in caseStudies.ts. `ways` are the "What stood in the way?" choices a story answers to.
// `small` marks a photo too small to be shown in a large tile.
export type Way = 'rents' | 'repairs' | 'stuck' | 'private' | 'exchange' | 'family' | 'buyer';
export const WAYS: [Way, string][] = [
	['rents', 'Low rents'],
	['repairs', 'Repairs or retrofits'],
	['stuck', 'Tried to sell before'],
	['family', 'Family owned'],
	['private', 'A quiet sale'],
	['exchange', 'A 1031 exchange'],
	['buyer', 'Buying, not selling'],
];

export const caseStudyHooks: Record<string, { figure: string; means: string; barrier: string; ways: Way[]; small?: boolean }> = {
	'the-burlington-portfolio-westlake-apartments': { figure: '192 units', means: 'exchanged into two Texas apartment communities', barrier: 'A publicized tenant strike and a new statewide rent law', ways: ['exchange'] },
	'941-normandie-ave-east-hollywood-apartments': { figure: '1 week', means: 'to several competing offers', barrier: 'A busy street, deferred maintenance and rents about 45% below market', ways: ['rents', 'repairs'] },
	'925-n-san-vicente-blvd-west-hollywood-apartments': { figure: 'Under a week', means: 'to go under contract', barrier: 'A mandatory seismic retrofit and deferred maintenance', ways: ['rents', 'repairs'] },
	'6938-coldwater-canyon-ave-north-hollywood-apartments': { figure: '15+ offers', means: 'in the first week', barrier: 'A soft-story retrofit still to do, and rents about 50% under market', ways: ['rents', 'repairs'], small: true },
	'467-s-bonnie-brae-st-westlake-apartments': { figure: '7 days', means: 'to multiple offers', barrier: 'Deferred maintenance and high operating costs', ways: ['repairs'], small: true },
	'3148-james-m-wood-blvd-koreatown-apartments': { figure: '$100,000', means: 'over the list price', barrier: 'Deferred maintenance and rents well below market', ways: ['rents', 'repairs'], small: true },
	'2429-cheremoya-ave-beachwood-canyon-apartments': { figure: 'Above list', means: 'the price set by the previous brokerage', barrier: 'Already listed with another brokerage, and it had stalled', ways: ['stuck'], small: true },
	'140-westmoreland-ave-koreatown-apartments': { figure: 'Early access', means: 'and an offer that beat competing bids', barrier: 'Other buyers wanted the same building', ways: ['buyer'] },
	'11667-goshen-ave-brentwood-apartments': { figure: '3 weeks', means: 'from contract to close of escrow', barrier: 'Deferred maintenance and no modern upgrades', ways: ['repairs'] },
	'11642-kiowa-ave-brentwood-apartments': { figure: '2 weeks', means: 'to find the buyer', barrier: 'Nearly a year on the market without traction', ways: ['stuck', 'rents'] },
	'1201-s-orange-grove-ave-mid-wilshire-apartments': { figure: 'Full price', means: 'on an accelerated timeline', barrier: 'Structural repairs, little parking and low rents', ways: ['rents', 'repairs', 'family'], small: true },
	'236-s-bonnie-brae-st-westlake-apartments': { figure: '65 units', means: 'sold off-market to a repeat buyer', barrier: 'Deferred maintenance and rents well under market', ways: ['private', 'rents', 'repairs'], small: true },
	'453-s-gramercy-pl-koreatown-apartments': { figure: 'Sold twice', means: 'in 2017, and again in 2020', barrier: 'Long-term tenants paying about 80% below market', ways: ['rents', 'private', 'repairs'] },
	'5455-inglewood-blvd-culver-city-apartments': { figure: '11 of 12', means: 'market-rate units leased before closing', barrier: 'A brand-new building, leased 15 to 20% below market', ways: ['buyer', 'private'] },
	'1513-arlington-ave-arlington-heights-apartments': { figure: '12 offers', means: 'and the buyer took on the repairs', barrier: 'Electrical panels and a balcony inspection the seller did not want to pay for', ways: ['repairs', 'exchange'] },
	'4412-4414-lockwood-ave-east-hollywood-apartments': { figure: '$1,050,000', means: 'for a property one family had owned since the 1960s', barrier: 'Significant deferred maintenance', ways: ['family', 'repairs'] },
};
