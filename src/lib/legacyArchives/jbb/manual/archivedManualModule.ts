import { archiveHref } from '../jbbArchiveSite';
import { familyNameOf, familyOf, manualStatusOf } from './manualWords';
import { manualModuleControlsOf, type ManualModuleControls } from './manualModuleControls';
import type { BadgeTone } from '$lib/components/site/badgeTones';

const keptNone = '';

/** One module of the site manual as the office master kept it, with how many read its published version. */
export type ArchivedManualModule = ManualModuleControls & {
	moduleId: string;
	code: string;
	family: string;
	familyName: string;
	title: string;
	purpose: string;
	body: string;
	publishedBody: string;
	statusNumber: string;
	statusLabel: string;
	statusTone: BadgeTone;
	version: string;
	publishedVersion: number;
	acknowledgedCount: number;
	href: string;
};

/** A module from its kept row and the count of acknowledgements of its published version. */
export function archivedManualModuleOf(fields: Record<string, string>, acknowledgedCount: number): ArchivedManualModule {
	const moduleId = fields.ManualModuleId ?? keptNone;
	const code = fields.Code ?? keptNone;
	const statusNumber = fields.Status ?? keptNone;
	const status = manualStatusOf(statusNumber);
	return {
		...manualModuleControlsOf(fields),
		moduleId,
		code,
		family: familyOf(code),
		familyName: familyNameOf(familyOf(code)),
		title: fields.Title ?? keptNone,
		purpose: fields.Purpose ?? keptNone,
		body: fields.Body ?? keptNone,
		publishedBody: fields.PublishedBody ?? keptNone,
		statusNumber,
		statusLabel: status.label,
		statusTone: status.tone,
		version: fields.Version ?? keptNone,
		publishedVersion: Number(fields.PublishedVersion ?? '0') || 0,
		acknowledgedCount,
		href: archiveHref(`/manual/${moduleId}`)
	};
}

/** Whether a version of the module was ever approved and published to the site. */
export const hasPublishedVersion = (module: ArchivedManualModule): boolean => module.publishedVersion > 0;
