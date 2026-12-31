// Map positions of the current listings, from LA County's public parcel map (looked up December 31, 2026). `side` and `dy` move the
// price tag so neighboring tags do not touch. A new listing without an entry here simply does not appear on the Listings page map.
export const listingCoordinates: Record<string, { lat: number; lng: number; side?: 'left' | 'right'; dy?: number }> = {
	'15835-15837-saticoy-st-los-angeles-ca-91406': { lat: 34.20886, lng: -118.47837 },
	'311-s-new-hampshire-ave-los-angeles-ca-90020': { lat: 34.06863, lng: -118.29329, side: 'left', dy: -12 },
	'4143-don-tomaso-dr-los-angeles-ca-90008': { lat: 34.00494, lng: -118.34611, side: 'left' },
	'1118-1120-sanborn-ave-los-angeles-ca-90029': { lat: 34.09288, lng: -118.27976 },
	'927-s-berendo-st-los-angeles-ca-90006': { lat: 34.05494, lng: -118.2945, side: 'left', dy: 14 },
	'5631-whitnall-hwy-los-angeles-ca-91601': { lat: 34.17313, lng: -118.35862 },
	'333-n-union-ave-los-angeles-ca-90026': { lat: 34.06838, lng: -118.26392 },
};
