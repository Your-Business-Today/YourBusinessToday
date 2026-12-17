import { madeUpStaffMember } from '../madeUp/madeUpStaffMember';
import type { PageAgreement } from './pageAgreement';

const listAddress = '/admin/ddb';
const keptStreamId = 'EBQS13cR9q4';
const keptStreamTitle = 'Add Google Sign-In to Your Juno App';
const keptStreamDate = 'Streamed live on 22 Sept 2025';
const keptInTheRepository = 'Each transcript is a file kept in the repository, read here and never changed on the site.';

export const adminDdbAgreement: PageAgreement = {
	route: listAddress,
	agreed: 'Every Juno live stream DDB holds a transcript of, with its title opening the transcript, when it streamed, how many words were said and a link to watch it on YouTube.',
	visits: [
		{
			name: 'with the transcripts kept in the repository',
			address: listAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpStaffMember,
			mustShow: ['DDB transcripts', keptStreamTitle, keptStreamDate],
			mustOffer: ['Watch on YouTube', 'Admin'],
			rowsAreOnlyRead: keptInTheRepository
		}
	]
};

export const adminDdbTranscriptAgreement: PageAgreement = {
	route: '/admin/ddb/[videoId]',
	agreed: 'One Juno live stream’s transcript: its title, when it streamed, how many words were said, a link to watch it on YouTube and everything said in it, a timestamped line at a time.',
	visits: [
		{
			name: 'with a kept stream',
			address: `${listAddress}/${keptStreamId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpStaffMember,
			mustShow: [keptStreamTitle, keptStreamDate, '[0:00]'],
			mustOffer: ['Watch on YouTube', 'DDB transcripts'],
			rowsAreOnlyRead: keptInTheRepository
		}
	]
};
