import { keptMoment } from './madeUpJbbArchiveSitePhotos';

export const toolboxTalkFormId = 'mu-forms-talk';
export const emergencyFormId = 'mu-forms-emergency';

const madeUpSubmission = (
	submissionId: string,
	slug: string,
	folderId: string,
	answers: Record<string, unknown>,
	more: Record<string, string>
) => ({
	FormSubmissionId: submissionId,
	FormSlug: slug,
	Status: '0',
	FormFolderId: folderId,
	SubmitterName: 'Made-up Sam Field',
	FormPackId: '',
	IsVerifiedLink: 'true',
	SentToEmail: 'sam@made-up.example',
	SentByName: 'Made-up Office',
	SubmittedAt: keptMoment('2026-11-20'),
	HandledByEmail: '',
	HandledAt: '',
	RedactedAt: '',
	DestroyedAt: '',
	AnswersJson: JSON.stringify(answers),
	...more
});

const toolboxTalkAnswers = {
	company: 'Made-up Build Ltd',
	site: 'Alder Row',
	talk: 'Made-up working at height',
	attendance: JSON.stringify([
		{
			attendee: 'Made-up Pat Ash',
			company: 'Made-up Build Ltd',
			signature: 'Pat Ash'
		}
	]),
	presenter_name: 'Made-up Sam Field',
	presenter_signature: 'Sam Field'
};

/** The made-up forms the portal received: a toolbox talk register and emergency contact forms waiting, handled and destroyed. */
export const madeUpFormSubmissions = [
	madeUpSubmission(toolboxTalkFormId, 'toolbox-talk', 'mu-forms-folder-site', toolboxTalkAnswers, {
		SubmittedAt: keptMoment('2026-11-21')
	}),
	madeUpSubmission(
		emergencyFormId,
		'emergency',
		'mu-forms-folder-sam',
		{
			name: 'Made-up Sam Field',
			ec_name: 'Made-up Robin Field',
			medical_detail: 'Made-up private detail'
		},
		{}
	),
	madeUpSubmission(
		'mu-forms-handled',
		'emergency',
		'mu-forms-folder-sam',
		{ name: 'Made-up Sam Field', ec_name: 'Made-up Old Contact' },
		{
			Status: '2',
			HandledByEmail: 'office@made-up.example',
			HandledAt: keptMoment('2026-10-02'),
			SubmittedAt: keptMoment('2026-10-01')
		}
	),
	madeUpSubmission(
		'mu-forms-destroyed',
		'emergency',
		'',
		{},
		{
			Status: '3',
			DestroyedAt: keptMoment('2026-09-01'),
			SubmittedAt: keptMoment('2026-01-01')
		}
	)
];
