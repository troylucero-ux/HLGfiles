export const site = {
	name: 'Highlight Multifamily Group',
	brokerage: 'Equity Union Commercial',
	url: 'https://highlightreg.com',
	officeAddress: '16820 Ventura Boulevard, Encino, CA 91436',
	officeDRE: '01811831',
	// The company's main number: every Call button, the structured data Google reads, and the call prompts use this.
	// Josh's own line stays on his team card below.
	phone: '310.339.5477',
	// Google Maps Platform API key (Places API (New) enabled), used client-side for address suggestions
	// on the BOV form. This is NOT a secret — Google Maps browser keys are visible in page source by
	// design; you secure it in the Google Cloud Console by restricting it to this site's domain(s)
	// under "API restrictions" / "Application restrictions", not by hiding it. Leave blank to disable
	// autocomplete (the address field still works as a plain text input).
	googleMapsApiKey: 'AIzaSyCkvLUOVAfSFT_WMocNQwhpLaWIp_FDhvY',
	// Homepage stat-bar figures, as displayed live on highlightreg.com (rounded marketing figures).
	stats: {
		unitsSold: '1,370+', // Troy chose this Dec 1, 2026: the closed sales list adds up to 1,379
		closedSalesVolume: '$350M+', // the closed sales list adds up to $350.18M
		landSqFtSold: '135,000+', // matches statsPrecise.landSqFt (135,000 SF of land for development), rounded
		exchangeSuccessRate: '100%',
		// The year the track-record figures start (Josh Kaplan's multifamily production, which began at a previous firm). Troy said
		// "2014 or 2015" on Nov 12, 2026; 2015 is used until Josh confirms, because a later year cannot overstate the record.
		trackRecordSince: '2015',
	},
	// Precise figures per the About page / project brief — use these in body copy and schema, not the rounded stat bar.
	statsPrecise: {
		units: 1370,
		volume: 350000000,
		landSqFt: 135000,
	},
	social: {
		linkedin: 'https://www.linkedin.com/company/highlight-multifamily-group/',
		instagram: 'https://www.instagram.com/highlightmultifamily/',
		threads: 'https://www.threads.com/@highlightmultifamily',
		facebook: 'https://www.facebook.com/LAMultifamily',
		x: 'https://x.com/HighlightMFG',
	},
};

export const team = [
	{
		slug: 'josh-kaplan',
		name: 'Josh Kaplan',
		title: 'Director',
		department: 'Multifamily Investments',
		dre: '01934177',
		languages: ['English'],
		phone: '310.405.1890',
		email: 'josh.kaplan@equityunion.com',
		linkedin: 'https://www.linkedin.com/in/josh-a-kaplan/',
		instagram: 'https://www.instagram.com/joshkaplanapartments/',
		facebook: 'https://www.facebook.com/josh.kaplan.549',
		headshot: '/images/bio/josh-kaplan-headshot.webp',
		bio: [
			'Josh Kaplan brings more than 22 years of experience in real estate brokerage, acquisitions, and asset management to every transaction. As co-founder of Highlight Multifamily Group, he has helped close over 1,370 multifamily units, 135,000 square feet of land for development, and more than $350,000,000 in sale value for his clients.',
			'Before founding Highlight, Josh served as Managing Director of Multifamily at Transwestern and as Director of Asset Management at Federal Realty Investment Trust. He spent seven years at Watt Companies, where he sourced and underwrote more than $900 million in acquisitions, and began his career in Deloitte’s financial advisory services group.',
			'Josh holds a B.S. in Economics and History from UCLA. He is an active member of the Apartment Association of Greater Los Angeles Products and Services Council and the UCLA Ziman Real Estate Alumni Group.',
		],
		specialties: ['Seller Representation', 'Buyer Representation', '1031 Exchange Strategy', 'Property Management Advisory'],
		education: 'B.S. Economics and History, UCLA',
	},
	{
		slug: 'troy-lucero',
		name: 'Troy Lucero',
		title: 'Director',
		department: 'Multifamily Investments',
		dre: '02015705',
		languages: ['English', 'Spanish'],
		phone: '310.339.5477',
		email: 'troy.lucero@equityunion.com',
		linkedin: 'https://www.linkedin.com/in/troylucero/',
		instagram: 'https://www.instagram.com/troylucero_apartmentguy/',
		facebook: 'https://www.facebook.com/troy.lucero.980',
		headshot: '/images/bio/troy-lucero-headshot.webp',
		bio: [
			'Troy Lucero has spent more than 10 years in commercial real estate, negotiating dispositions, 1031 exchanges, and development site sales for apartment owners across Los Angeles and nationwide. As co-founder of Highlight Multifamily Group, he has helped close over 1,370 multifamily units, 135,000 square feet of land for development, and more than $350,000,000 in sale value for his clients.',
			'Troy holds a B.S. in Finance from California State University, Northridge, and brings a disciplined, data-driven approach to every listing and every client relationship.',
			'Troy grew up in a Spanish-speaking household and is fluent in Spanish. He works with apartment owners and their families in English or Spanish. Se habla español.',
		],
		specialties: ['Seller Representation', 'Buyer Representation', '1031 Exchange Strategy', 'Property Management Advisory'],
		education: 'B.S. Finance, California State University, Northridge',
	},
];

export const supportTeam = [
	{ slug: 'zach-pomer', name: 'Zach Pomer', title: 'Marketing Director', headshot: '/images/bio/zach-pomer-headshot.webp' },
	{ slug: 'monica-hernandez', name: 'Monica Hernandez', title: 'Transaction Coordinator', headshot: '/images/bio/monica-hernandez-headshot.webp' },
	{ slug: 'billy-rhodes', name: 'Billy Rhodes', title: 'Photographer & Videographer', headshot: '/images/bio/billy-rhodes-headshot.webp' },
];

export const press = [
	{
		name: 'Yahoo Finance',
		url: 'https://finance.yahoo.com/news/multifamily-investment-powerhouses-josh-kaplan-014500450.html',
	},
	{
		name: 'Traded',
		url: 'https://traded.co/agent/josh-kaplan/',
	},
	{
		name: 'Bisnow',
		url: 'https://www.bisnow.com/news/los-angeles/commercial-real-estate/this-weeks-la-deal-sheet-55971',
	},
];

// Quote from Equity Union's CEO, as published by Yahoo Finance when Highlight joined Equity Union Commercial. Only the first two
// sentences are used on the site; the full quote continues "It is an honor for us to welcome them and Highlight Real Estate Group to our team".
export const ceoQuote = {
	text: 'Josh and Troy are exceptionally well respected in the commercial real estate industry and community. They exude strength, intellect and a strong business acumen.',
	name: 'Harma Hartouni',
	title: 'CEO, Equity Union',
	source: 'Yahoo Finance',
	url: press[0].url,
};

// Real client testimonials provided directly by Troy Lucero (co-founder).
// Our Google rating, shown on the Testimonials page as "5 Stars on Google" (no review count and no link to the Google profile, on
// purpose, so the site does not point strangers to the profile). It was 5.0 from the Google Places service on November 12, 2026.
// If the rating ever drops below 5, change this and the wording on that page.
export const googleReviews = {
	rating: 5,
};

// `pull` is the phrase shown large: it must be word for word from the quote. `fact` only repeats what the review or our records say.
// Google reviews were last copied on December 31, 2026.
export const testimonials: {
	quote: string;
	attribution: string;
	pull: string;
	fact?: string;
	photo?: string;
	photoName?: string;
	caseStudySlug?: string;
	verified?: boolean;
	featured?: boolean;
}[] = [
	{
		quote:
			"Josh and Troy from the Highlight Group at Equity Union represented me in the sale of my apartment building in Los Angeles and brought multiple qualified offers to the table. Before closing, the team helped me identify several good options for my 1031 Exchange. The team's connection with brokers in Austin also greatly helped me transition smoothly into apartment ownership in Texas. I highly recommend them if you're buying or selling multifamily property.",
		attribution: 'Lisa E., Google Review',
		pull: 'brought multiple qualified offers to the table',
		fact: 'Sold in Los Angeles, bought in Texas',
		photo: '/images/listings/131-171-s-burlington-ave-los-angeles-ca-90057/the-burlington-portfolio-los-angeles-ca-1.webp',
		photoName: 'The Burlington Portfolio, Westlake',
		caseStudySlug: 'the-burlington-portfolio-westlake-apartments',
		verified: true,
	},
	{
		quote:
			'I have done business with other agencies in the past, but none of them are even comparable. I credit Josh and Troy for helping me pick the perfect time to list my property, and for making the sale a complete success.',
		attribution: 'Martine M., Seller of 6938 Coldwater Canyon Ave',
		pull: 'none of them are even comparable',
		fact: 'Sold 6938 Coldwater Canyon Ave',
		caseStudySlug: '6938-coldwater-canyon-ave-north-hollywood-apartments',
		verified: true,
		featured: true,
	},
	{
		quote:
			"I had a 14-unit building in Koreatown that I'd owned for years and finally decided it was time to sell. A friend referred me to Troy Lucero and Josh Kaplan at Highlight Real Estate Group and I'm really glad they did. These guys know the LA multifamily market inside and out. They got me strong offers, walked me through everything, and were always straight with me. Selling a building like this can be stressful but they made it a lot smoother than I expected. If you own apartments in LA and are thinking about selling, give them a call. I'll definitely be going back to them when I'm ready to make my next move.",
		attribution: 'Steve C., Google Review',
		pull: 'These guys know the LA multifamily market inside and out.',
		fact: 'Sold 14 units in Koreatown',
		verified: true,
	},
	{
		quote:
			"We just sold our 12-unit apartment building in Los Angeles with Troy and Josh at Highlight Real Estate Group, and honestly, we couldn't be happier with how everything went. Our family had owned this property for over 15 years, so this wasn't just a transaction for us, it was a big moment. We needed people we could actually trust, and Troy and Josh delivered on that completely. They were always easy to get ahold of, walked us through every offer that came and summarized all the key points every time so we actually understood what we were looking at and never made us feel rushed or pressured. You can tell they really know the LA multifamily and investment property market. If you own an apartment building in Los Angeles and are thinking about selling, we'd absolutely point you in their direction. They made a stressful process feel manageable, and that meant a lot to our family.",
		attribution: 'Gustavo M., Google Review',
		pull: 'We needed people we could actually trust, and Troy and Josh delivered on that completely.',
		fact: 'Sold 12 units in Los Angeles',
		verified: true,
	},
	{
		quote: "I really appreciated Troy and Josh's advice with regard to the LA apartment market. Highly recommend these guys if you want a broker who actually listens.",
		attribution: 'Jorge M., Google Review',
		pull: 'a broker who actually listens',
		verified: true,
		featured: true,
	},
	{
		quote:
			'Josh Kaplan and Troy Lucero at Highlight Real Estate Group helped us close on a 9-unit apartment building in Arlington Heights, Los Angeles. Highly recommend this team for anyone buying or selling an apartment building in Los Angeles.',
		attribution: 'Eman D., Google Review',
		pull: 'helped us close on a 9-unit apartment building',
		fact: '9 units in Arlington Heights',
		photo: '/images/listings/1513-arlington-ave-los-angeles-ca-90019/1513-arlington-ave.webp',
		photoName: '1513 Arlington Ave, Arlington Heights',
		verified: true,
		featured: true,
		caseStudySlug: '1513-arlington-ave-arlington-heights-apartments',
	},
	{
		quote:
			'Troy and Josh did an excellent job representing us in the purchase of two apartment buildings in Santa Monica. Most recently, they helped us acquire a 6 unit property in Santa Monica as well. They were knowledgeable, responsive, and made the entire process smooth and straightforward. I would highly recommend them to anyone looking to purchase an apartment property.',
		attribution: 'Arsine P., Google Review',
		pull: 'made the entire process smooth and straightforward',
		fact: 'Bought in Santa Monica',
		// The 6-unit purchase in this review: 2820 3rd St (confirmed by Troy, December 31, 2026).
		photo: '/images/listings/2820-3rd-st-santa-monica-ca-90405/gallery/mls-front-view.webp',
		photoName: '2820 3rd St, Santa Monica',
		verified: true,
	},
	{
		quote:
			"Troy and Josh did a great job selling our 7 unit apartment building in Los Angeles. Troy kept me closely informed and was very responsive, and even through a tough escrow he was honest and upfront the whole way. I'd recommend them to any multifamily owner looking for an experienced investment sale broker. These guys are the BEST!!!",
		attribution: 'Wanda, Google Review',
		pull: 'honest and upfront the whole way',
		fact: 'Sold 7 units in Los Angeles',
		// 4412-4414 Lockwood Ave (confirmed by Troy, December 31, 2026).
		photo: '/images/listings/4412-4414-lockwood-ave-los-angeles-ca-90029/4412-4414-lockwood-ave-los-angeles-ca.webp',
		photoName: '4412-4414 Lockwood Ave, East Hollywood',
		caseStudySlug: '4412-4414-lockwood-ave-east-hollywood-apartments',
		verified: true,
	},
	{
		quote:
			"We had originally started working with another agent to sell our 24-unit apartment building in Pico Union, Los Angeles, and we decided to make a change. We are so glad we did. Josh Kaplan and Troy Lucero at Highlight Multifamily Group gave us a noticeably better level of service. They were knowledgeable, responsive, and honest with us from start to finish, guiding us through the sale of our apartment building with confidence. They clearly understand the Los Angeles multifamily market. If you are thinking of selling an apartment building in Los Angeles, we recommend Highlight Multifamily Group.",
		attribution: 'Martha R., Google Review',
		pull: 'a noticeably better level of service',
		fact: 'Sold 24 units in Pico Union',
		// Troy confirmed on December 31, 2026 that this was 1136 S Alvarado St.
		photo: '/images/listings/1136-s-alvarado-st-los-angeles-ca-90006/1136-s-alvarado-st-los-angeles-ca.webp',
		photoName: '1136 S Alvarado St, Pico-Union',
		verified: true,
	},
	{
		quote:
			"I highly recommend Josh and Troy! They are honest, knowledgeable, and straightforward in their advice. Whether it comes to selling or holding, I have complete confidence in their guidance and trust that they always have my best interests in mind. Their professionalism, transparency, and integrity truly set them apart!",
		attribution: 'Diana N., Google Review',
		pull: 'I have complete confidence in their guidance',
		verified: true,
	},
	{
		quote:
			"Working with Josh Kaplan and Troy Lucero was an absolute pleasure. They helped my mom with her real estate needs, and I couldn't be more grateful for how patient, attentive, and caring they were throughout the entire process. They kept us informed every step of the way and truly had her best interests at heart. Highly recommend!",
		attribution: 'Jennifer P., Google Review',
		pull: 'truly had her best interests at heart',
		verified: true,
	},
	{
		quote:
			"The Highlight Multifamily Group team is one of the best in Los Angeles. I highly recommend them!",
		attribution: 'Hwk L., Google Review',
		pull: 'one of the best in Los Angeles',
		verified: true,
	},
];
