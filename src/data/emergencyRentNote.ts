// TEMPORARY. Emergency rent limits in Los Angeles (Penal Code section 396).
// Checked January 1, 2027: Cal OES lists the early December 2026 storm limit for Los Angeles and Ventura until 1/1/2027
// (https://www.caloes.ca.gov/office-of-the-director/policy-administration/legal-affairs/price-gouging/).
// The City of Los Angeles wildfire emergency was continued December 2, 2026 with no end date, and no source confirmed a limit past January 1.
// Once the limits are confirmed over, delete this file and every place that uses it (grep RENT_EMERGENCY).
export const RENT_EMERGENCY_NOTE = [
	'Emergency rent limits (checked January 1, 2027). Under [Penal Code section 396](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=396.&lawCode=PEN), landlords generally cannot raise the rent on a home by more than 10%, for a current or a new tenant, while an emergency limit is in place. The [state’s list](https://www.caloes.ca.gov/office-of-the-director/policy-administration/legal-affairs/price-gouging/) shows the limit for Los Angeles County, from the early December 2026 storms, ending January 1, 2027, unless it is extended. The county and the City of Los Angeles can declare and extend their own. Before you raise a rent by more than 10%, confirm what is in effect where your building is.',
	'Since January 1, 2027, these limits cover leases of any length ([SB 1365](/insights/sb-1365-emergency-rent-cap-la-apartment-owners/)), with narrow exceptions the owner has to prove. The 10% is generally measured from the rent charged or advertised before the declaration. If a rent-controlled unit becomes vacant while a limit is in place, the starting point is the previous tenant’s rent or 160% of HUD’s fair market rent, whichever is higher. A unit not rented or offered in the year before is also tied to the HUD figure. City rent control limits still apply. Ask a landlord-tenant attorney before you set a rent. More in the [Attorney General’s price gouging FAQ](https://oag.ca.gov/consumers/pricegougingduringdisasters).',
];

export const RENT_EMERGENCY_SHORT =
	'Emergency limits, checked January 1, 2027: after the early December storms, state law generally limited rent increases in Los Angeles County to 10%, including for a new tenant, until January 1, 2027, unless extended. The City or county can also have its own limit. Before raising a rent by more than 10%, including on a vacant unit, check with an attorney.';

export const RENT_EMERGENCY_SHORT_ES =
	'Límites de emergencia, verificado el 1 de enero de 2027: tras las tormentas de principios de diciembre, la ley estatal en general limitó los aumentos de renta al 10% en el Condado de Los Ángeles, también para un inquilino nuevo, hasta el 1 de enero de 2027, salvo que se extienda. La Ciudad o el condado también pueden tener su propio límite. Antes de subir una renta más del 10%, incluso en una unidad vacía, consulte a un abogado.';
