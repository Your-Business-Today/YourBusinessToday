import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { keptMoment, madeUpAction, madeUpCertificate, madeUpCheck } from './madeUpJbbArchiveFormRows';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const keptCertificatePath = 'mu-session/mu-upload-cert-1/made-up-cscs-card.pdf';

/** A made-up export of three right to work checks, four certificates and two workstation actions, read as at 10 Dec 2026. */
export const madeUpFormRegisterTables: MadeUpExport = {
	RightToWorkChecks: [
		madeUpCheck('mu-rtw-1', 'Made-up Sam Field', {
			EngagedSince: '2026-03-02',
			Route: '1',
			Reference: 'MADE-UP-SHARE-CODE',
			CheckedOn: '2026-03-05',
			RecordedAt: keptMoment('2026-03-06'),
			IsTimeLimited: 'true',
			PermissionExpiresOn: '2027-01-20',
			FollowUpOn: '2026-11-11',
			EvidenceUploadId: 'mu-upload-rtw-1',
			ConfirmedOn: '2026-03-07'
		}),
		madeUpCheck('mu-rtw-2', 'Made-up Alex Brook', { EngagedAs: '1', CheckedByName: '', IsEvidenceFiled: 'false' }),
		madeUpCheck('mu-rtw-3', 'Made-up Kit Moss', { Outcome: '1', EngagementEndedOn: '2026-08-01' })
	],
	TrainingRecords: [
		madeUpCertificate('mu-tr-1', 'Made-up Sam Field', 'CSCS card', '2026-12-01', {
			CertificateUploadId: 'mu-upload-cert-1',
			LastChasedAt: keptMoment('2026-11-25'),
			ChaseCount: '2'
		}),
		madeUpCertificate('mu-tr-2', 'Made-up Alex Brook', 'First aid at work', '2026-12-30'),
		madeUpCertificate('mu-tr-3', 'Made-up Alex Brook', 'Asbestos awareness', '2027-06-01'),
		madeUpCertificate('mu-tr-4', 'Made-up Kit Moss', 'PASMA', '2027-02-01', { EndedOn: '2026-08-01' })
	],
	WorkstationActions: [
		madeUpAction('mu-ws-1', 'Made-up Sam Field', 'Office desk', 'Get a footrest', { RaisedAt: keptMoment('2026-11-02') }),
		madeUpAction('mu-ws-2', 'Made-up Alex Brook', 'Home desk', 'Raise the screen to eye level', {
			State: '1',
			Note: 'Riser fitted',
			ResolvedByEmail: 'office@made-up.example',
			ResolvedAt: keptMoment('2026-10-08')
		})
	],
	FormUploads: [
		{ FormUploadId: 'mu-upload-rtw-1', FileName: 'made-up-share-code-result.pdf', BlobRef: 'right-to-work/mu-rtw-1/mu-upload-rtw-1/made-up-share-code-result.pdf' },
		{ FormUploadId: 'mu-upload-cert-1', FileName: 'made-up-cscs-card.pdf', BlobRef: keptCertificatePath }
	]
};

const storedCertificate: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000801',
	archive_id: madeUpJbbArchiveId,
	container: 'form-uploads',
	file_path: keptCertificatePath,
	folder_path: keptCertificatePath.slice(0, keptCertificatePath.lastIndexOf('/')),
	byte_count: 2048,
	sha256: '8'.repeat(64),
	arrived_at: '2026-12-10T09:20:00Z'
};

/** The archive's project keeping the made-up forms registers and the one certificate the export stored. */
export function jbbArchiveFormRegistersHolding(): MadeUpData {
	return jbbArchiveHoldingOf(madeUpFormRegisterTables, [storedCertificate]);
}
