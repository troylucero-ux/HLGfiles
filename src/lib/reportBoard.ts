// Price per unit in each of the submarket market reports, highest first. Read straight from the report data files
// (src/data/submarketReport<Area>.ts), so a monthly refresh updates every place that compares the neighborhoods.
import { posts } from '../data/posts';
import { REPORT_AREAS, type ReportArea } from '../data/submarketReportAreas';

type Half = { sales: number; ppu: number | null };
type Data = { name: string; now: { rso: Half }; last: { rso: Half } };
const files = Object.values(import.meta.glob('../data/submarketReport[A-Z]*.ts', { eager: true })).flatMap((m) => Object.values(m as object)) as Data[];

export const reportBoard = (Object.keys(REPORT_AREAS) as ReportArea[])
	.flatMap((area) => {
		const d = files.find((f) => f?.name === REPORT_AREAS[area].name && f.now?.rso);
		const post = posts.find((p) => p.reportArea === area);
		if (!d?.now.rso.ppu || !post) return [];
		return [{ area, name: d.name, href: `/insights/${post.slug}/`, now: d.now.rso.ppu, last: d.last.rso.ppu, few: d.now.rso.sales < 10, cut: REPORT_AREAS[area].cut }];
	})
	.sort((a, b) => b.now - a.now);
