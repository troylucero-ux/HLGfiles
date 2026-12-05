// Number formats shared by the year-to-date market update article (src/data/posts.ts) and its charts
// (src/components/MarketYtdCharts.astro), so the text and the graphics always show the same figures.
export const n0 = (x: number) => Math.round(x).toLocaleString('en-US');
export const usd = (x: number) => '$' + n0(x);
export const bn = (x: number) => '$' + (x / 1e9).toFixed(2) + 'B';
export const bnWords = (x: number, digits = 2) => '$' + (x / 1e9).toFixed(digits) + ' billion';
/** Small whole numbers as words at the start of a sentence, for example "Ten". */
export const numWord = (n: number) => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][n] ?? n0(n);
export const mmWords = (x: number) => '$' + n0(x / 1e6) + ' million';
export const mm = (x: number) => '$' + n0(x / 1e6) + 'M';
export const vol = (x: number) => (x >= 1e9 ? bn(x) : mm(x));
export const k = (x: number) => '$' + Math.round(x / 1000) + 'K';
export const capf = (x: number) => (x * 100).toFixed(2) + '%';
/** Percent change with a true minus sign, for example "+2%" or "−6%". */
export const pct = (from: number, to: number) => {
	const p = (to / from - 1) * 100;
	return (p >= 0 ? '+' : '−') + Math.abs(Math.round(p)) + '%';
};
/** The size of a change without its sign, for sentences like "up 2%". */
export const pctAbs = (from: number, to: number) => Math.abs(Math.round((to / from - 1) * 100)) + '%';
export const arrow = (from: number, to: number) => (to >= from ? '▲' : '▼');
/** Change in percentage points between two cap rates as printed, so 5.92% to 5.99% reads 0.07 and not 0.08. */
export const capDiff = (from: number, to: number) => Number((to * 100).toFixed(2)) - Number((from * 100).toFixed(2));
export const capDelta = (from: number, to: number) => {
	const d = capDiff(from, to);
	return (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(2) + ' pts';
};
export const askPts = (from: number, to: number) => {
	const d = (to - from) * 100;
	return (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(1) + ' pts';
};
