import { inWholePounds } from '../requests/wholePounds';
import { numberOf } from '../labour/labourFigures';
import { LeadStages } from './leadStageWords';
import type { ArchivedLead } from './archivedLead';

const recentDays = 30;
const dayInMilliseconds = 86_400_000;
const yearLength = 4;

/** The four figures over the register, counted as the portal counted them on the day the export was taken. */
export function leadFiguresOf(leads: ArchivedLead[], exportBuiltAt: string) {
	const open = leads.filter(({ isOpen }) => isOpen);
	const openValue = open.reduce((total, lead) => total + numberOf(lead.estimatedValue), 0);
	const exportYear = exportBuiltAt.slice(0, yearLength);
	const recentSince = Date.parse(exportBuiltAt) - recentDays * dayInMilliseconds;
	const wonThisYear = leads.filter((lead) => lead.stage === LeadStages.won && lead.stageChangedAt.startsWith(exportYear));
	const newRecently = leads.filter((lead) => Date.parse(lead.capturedAt) >= recentSince);
	return [
		{ label: 'Open leads', value: String(open.length) },
		{ label: 'Open pipeline', value: inWholePounds(String(openValue)) },
		{ label: 'Won this year', value: String(wonThisYear.length) },
		{ label: 'New in the last 30 days', value: String(newRecently.length) }
	];
}
