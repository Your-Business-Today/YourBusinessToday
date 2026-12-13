import { legacyArchiveHolding, madeUpArchiveId } from '../madeUp/madeUpLegacyArchive';
import { legacyDataAddress } from './legacyData';
import { madeUpSchemaFileId } from '../madeUp/madeUpLegacyArchiveFiles';
import type { PageAgreement } from './pageAgreement';

const filesAddress = `${legacyDataAddress}/archives/${madeUpArchiveId}/files`;

export const legacyDataFilesAgreement: PageAgreement = {
	route: '/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/files',
	agreed: 'An archive’s stored files a container and a folder at a time, each file opened or downloaded, with the way back up.',
	visits: [
		{
			name: 'the containers',
			address: filesAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['documents', 'chat-images'],
			mustOffer: ['documents', 'Back to the archive']
		},
		{
			name: 'a folder of files',
			address: `${filesAddress}?container=documents&folder=jobs%2F1947`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['Files in 1947', 'survey.pdf', 'photo.jpg'],
			mustOffer: ['survey.pdf', 'Download', 'Every container']
		}
	]
};

export const legacyDataSqlFileAgreement: PageAgreement = {
	route: '/projects/[projectId]/legacy-data/archives/[archiveId=uuid]/sql/[sqlFileId=uuid]',
	agreed: 'The archive’s schema or README read on the page, with a way to download it.',
	visits: [
		{
			name: 'the schema',
			address: `${legacyDataAddress}/archives/${madeUpArchiveId}/sql/${madeUpSchemaFileId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['schema.md', 'Title nvarchar(200)'],
			mustOffer: ['Download schema.md', 'Back to the archive']
		}
	]
};
