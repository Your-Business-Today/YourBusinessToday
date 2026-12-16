import { alderRowId } from './madeUpJbbArchiveProjects';
import type { MadeUpExport } from './madeUpJbbArchiveExport';

const keptDay = (day: string) => `${day}T00:00:00.0000000+00:00`;

const madeUpRequest = (requestId: string, kind: string, reference: string, title: string, raisedOn: string) => ({
	RequestId: requestId,
	ProjectId: alderRowId,
	Kind: kind,
	Status: '1',
	Reference: reference,
	Title: title,
	RaisedAt: keptDay(raisedOn),
	Description: ''
});

/** The made-up programme's claims: a Notice of Delay, the Extension of Time arising from it, two critical path RFIs and the client's LADs claim. */
export const programmeClaimTables: MadeUpExport = {
	Requests: [
		{ ...madeUpRequest('mu-prog-nod', '3', 'NOD-01', 'Made-up roof delay notice', '2026-10-05'), Description: 'Made-up rain stopped the roof.' },
		{ ...madeUpRequest('mu-prog-eot', '6', 'EOT-01', 'Made-up roof delay', '2026-10-12'), Number: '9', EotDaysClaimed: '14', EotDaysGranted: '', RelatedNodRequestId: 'mu-prog-nod' },
		{ ...madeUpRequest('mu-prog-rfi-open', '0', 'RFI-007', 'Made-up rooflight kerb detail', '2026-10-01'), CriticalPath: 'true', ResponseDue: keptDay('2026-10-08') },
		{ ...madeUpRequest('mu-prog-rfi-closed', '0', 'RFI-004', 'Made-up truss spacing', '2026-09-10'), CriticalPath: 'true', Status: '4', ClosedAt: keptDay('2026-09-15') }
	],
	LadClaims: [
		{
			LadClaimId: 'mu-lad',
			ProjectId: alderRowId,
			Reference: 'LAD-0001',
			Title: 'Made-up late handover',
			Description: '',
			PeriodFrom: keptDay('2026-10-09'),
			PeriodTo: keptDay('2026-10-23'),
			DaysClaimed: '14',
			RatePerWeek: '1500',
			Amount: '3000',
			Status: '1',
			RaisedAt: keptDay('2026-10-26'),
			CreatedByEmail: 'pm@made-up.example'
		}
	]
};
