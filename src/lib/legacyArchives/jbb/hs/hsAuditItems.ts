import { classLetterOf, commentCodeOf, hsAuditSectionNames, pointsOffOf, timeScaleCodeOf } from './hsItemWords';

/** One item of a site audit's framework as the portal's HsAuditItems table kept it. */
export type ArchivedHsAuditItem = {
	itemId: string;
	auditId: string;
	code: string;
	section: number;
	displayOrder: number;
	name: string;
	commentCode: string;
	rate: string;
	classLetter: string;
	pointsOff: number;
	timeScaleCode: string;
	findings: string;
	owner: string;
	dateRectified: string;
	isAction: boolean;
};

/** A section of an audit's framework, its items in the order the sheet listed them. */
export type HsAuditSection = { section: number; title: string; items: ArchivedHsAuditItem[] };

/** An audit item from its kept row. */
export function archivedHsAuditItemOf(fields: Record<string, string>): ArchivedHsAuditItem {
	const findingClass = fields.Class ?? '';
	const comment = fields.Comment ?? '';
	return {
		itemId: fields.HsAuditItemId ?? '',
		auditId: fields.HsAuditId ?? '',
		code: fields.Code ?? '',
		section: Number(fields.Section ?? ''),
		displayOrder: Number(fields.DisplayOrder ?? ''),
		name: fields.Name ?? '',
		commentCode: commentCodeOf(comment),
		rate: (fields.Rate ?? '').trim(),
		classLetter: classLetterOf(findingClass),
		pointsOff: findingClass.trim() === '' && comment.trim() === '' ? 0 : pointsOffOf(findingClass, comment),
		timeScaleCode: timeScaleCodeOf(fields.TimeScale ?? ''),
		findings: fields.Findings ?? '',
		owner: fields.OwnerName ?? '',
		dateRectified: fields.DateRectified ?? '',
		isAction: (fields.HsRecordId ?? '').trim() !== ''
	};
}

/** An audit's items grouped by section in the framework's order, each section's items in the sheet's order. */
export function sectionsOf(items: ArchivedHsAuditItem[]): HsAuditSection[] {
	const sectionNumbers = [...new Set(items.map(({ section }) => section))].sort((first, second) => first - second);
	return sectionNumbers.map((section) => ({
		section,
		title: `${section}. ${hsAuditSectionNames[String(section)] ?? 'Section'}`,
		items: items.filter((item) => item.section === section).sort((first, second) => first.displayOrder - second.displayOrder)
	}));
}
