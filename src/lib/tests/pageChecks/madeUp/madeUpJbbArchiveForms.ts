import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { keptMoment } from './madeUpJbbArchiveSitePhotos';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';
import { emergencyFormId, madeUpFormSubmissions, toolboxTalkFormId } from './madeUpJbbArchiveFormSubmissions';

export { emergencyFormId, toolboxTalkFormId };
const healthAndSafetyContainer = 'form-health-and-safety';
const keptRegisterPath = 'mu-forms-talk/made-up-register.jpg';

const madeUpFormsTables: MadeUpExport = {
	FormFolders: [
		{
			FormFolderId: 'mu-forms-folder-sam',
			Name: 'Made-up Sam Field',
			Kind: '0',
			EngagementEndedOn: '',
			VehicleReturnedOn: '',
			LastSubmittedAt: keptMoment('2026-11-20')
		},
		{
			FormFolderId: 'mu-forms-folder-site',
			Name: 'Made-up Alder Row',
			Kind: '2',
			EngagementEndedOn: '',
			VehicleReturnedOn: '',
			LastSubmittedAt: keptMoment('2026-11-21')
		}
	],
	FormSubmissions: madeUpFormSubmissions,
	FormUploads: [
		{
			FormUploadId: 'mu-forms-upload-register',
			FormSubmissionId: toolboxTalkFormId,
			QuestionKey: 'photo',
			FileName: 'made-up-register.jpg',
			BlobRef: `${healthAndSafetyContainer}/${keptRegisterPath}`,
			Store: '3',
			DeletedAt: ''
		},
		{
			FormUploadId: 'mu-forms-upload-passport',
			FormSubmissionId: toolboxTalkFormId,
			QuestionKey: 'id',
			FileName: 'made-up-passport.jpg',
			BlobRef: 'form-right-to-work/mu/made-up-passport.jpg',
			Store: '1',
			DeletedAt: ''
		}
	],
	FormInvites: [
		{
			FormInviteId: 'mu-forms-invite',
			FormSlug: 'emergency',
			PersonName: 'Made-up Sam Field',
			CompanyName: '',
			Email: 'sam@made-up.example',
			SentByName: 'Made-up Office',
			SentAt: keptMoment('2026-11-18'),
			OpenedAt: keptMoment('2026-11-19'),
			UsedAt: keptMoment('2026-11-20'),
			ExpiresAt: keptMoment('2026-12-02'),
			FormSubmissionId: emergencyFormId,
			CancelledAt: ''
		}
	],
	FormPacks: [
		{
			FormPackId: 'mu-forms-pack',
			PersonName: 'Made-up Alex Brook',
			Email: 'alex@made-up.example',
			EngagedAs: 'Employee',
			SentByName: 'Made-up Office',
			SentAt: keptMoment('2026-11-17'),
			OpenedAt: '',
			CompletedAt: '',
			ChaseCount: '1',
			ExpiresAt: keptMoment('2026-12-01'),
			CancelledAt: ''
		}
	]
};

const storedRegister: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000801',
	archive_id: madeUpJbbArchiveId,
	container: healthAndSafetyContainer,
	file_path: keptRegisterPath,
	folder_path: keptRegisterPath.slice(0, keptRegisterPath.lastIndexOf('/')),
	byte_count: 4096,
	sha256: '8'.repeat(64),
	arrived_at: '2026-12-03T15:20:00Z'
};

/** A made-up export of forms: a toolbox talk register, emergency contact forms handled, waiting and destroyed, a link and a pack. */
export function jbbArchiveFormsHolding(): MadeUpData {
	return jbbArchiveHoldingOf(madeUpFormsTables, [storedRegister]);
}
