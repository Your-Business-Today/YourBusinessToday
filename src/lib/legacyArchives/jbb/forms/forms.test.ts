import { describe, expect, it } from 'vitest';
import { answerLinesOf, otherFilesOf } from './formAnswers';
import { archivedFormFileOf, isLookedFor } from './formFiles';
import { archivedFormLinkOf, archivedFormPackOf } from './formLinks';
import { archivedFormSubmissionOf, newestFirst } from './formSubmissions';
import { formChipTabsOf, submissionsShownFor } from './formChips';
import { formSubmissionNoteOf } from './formSubmissionFacts';

const submissionOf = (more: Record<string, string>) =>
	archivedFormSubmissionOf({ FormSubmissionId: 'mu-1', FormSlug: 'emergency', Status: '0', SubmittedAt: '2026-10-01', ...more });

describe('a submission as the received list read it', () => {
	it('names its form and how it came', () => {
		const submission = submissionOf({ FormPackId: 'mu-pack' });
		expect(submission.formTitle).toBe('Emergency Contact Form');
		expect(submission.linkText).toBe('New starter pack');
		expect(submissionOf({ IsVerifiedLink: 'true' }).linkText).toBe('One-time link');
		expect(submissionOf({}).linkText).toBe('Open address');
	});

	it('is to handle while new or in progress, and destroyed once the portal destroyed it', () => {
		expect(submissionOf({ Status: '1' }).isToHandle).toBe(true);
		expect(submissionOf({ Status: '2' }).isToHandle).toBe(false);
		expect(submissionOf({ DestroyedAt: '2026-11-01' }).isDestroyed).toBe(true);
	});

	it('lists newest first and narrows by chip and folder', () => {
		const older = submissionOf({ FormSubmissionId: 'mu-old', SubmittedAt: '2026-01-01', Status: '2', FormFolderId: 'mu-f' });
		const newer = submissionOf({ FormSubmissionId: 'mu-new', SubmittedAt: '2026-12-01' });
		const listed = newestFirst([older, newer]);
		expect(listed.map(({ submissionId }) => submissionId)).toEqual(['mu-new', 'mu-old']);
		expect(submissionsShownFor(listed, 'to-handle', '')).toEqual([newer]);
		expect(submissionsShownFor(listed, 'everything', 'mu-f')).toEqual([older]);
		expect(formChipTabsOf(listed, '').map(({ count }) => count)).toEqual([1, 1, 2]);
	});

	it('says when the portal had destroyed or redacted it', () => {
		expect(formSubmissionNoteOf(submissionOf({ Status: '3' }))).toContain('destroyed');
		expect(formSubmissionNoteOf(submissionOf({ RedactedAt: '2026-11-02T00:00:00Z' }))).toContain('removed');
		expect(formSubmissionNoteOf(submissionOf({}))).toBe('');
	});
});

describe('what a submission answered', () => {
	it('withholds the answers the portal withheld, saying only that there was one', () => {
		const answers = JSON.stringify({ ec_name: 'Made-up Robin', medical_detail: 'Made-up condition' });
		const lines = answerLinesOf('emergency', answers, []);
		const medical = lines.find(({ key }) => key === 'medical_detail');
		expect(medical?.isWithheld).toBe(true);
		expect(medical?.text).toBe('');
		expect(JSON.stringify(lines)).not.toContain('Made-up condition');
		expect(lines.some(({ key }) => key === 'support_detail')).toBe(false);
	});

	it('reads a register as rows under its columns and a signature by its typed name', () => {
		const answers = JSON.stringify({
			attendance: JSON.stringify([{ attendee: 'Made-up Sam', company: 'Made-up Ltd' }, { attendee: '' }]),
			presenter_signature_name: 'Made-up Presenter'
		});
		const lines = answerLinesOf('toolbox-talk', answers, []);
		const attendance = lines.find(({ key }) => key === 'attendance');
		expect(attendance?.table).toEqual(expect.objectContaining({ rows: [{ attendee: 'Made-up Sam', company: 'Made-up Ltd' }] }));
		expect(lines.find(({ key }) => key === 'presenter_signature')?.text).toBe('Made-up Presenter');
		expect(lines.some(({ key }) => key === '_sec_consultation')).toBe(false);
	});

	it('keeps files the form asked for on their question and the rest apart', () => {
		const asked = archivedFormFileOf({ FormUploadId: 'u1', QuestionKey: 'ec_name', BlobRef: 'b', Store: '0' });
		const loose = archivedFormFileOf({ FormUploadId: 'u2', QuestionKey: 'other', BlobRef: 'b', Store: '0' });
		const lines = answerLinesOf('emergency', '{}', [asked, loose]);
		expect(lines.find(({ key }) => key === 'ec_name')?.files).toEqual([asked]);
		expect(otherFilesOf('emergency', [asked, loose])).toEqual([loose]);
	});

	it('never opens a right-to-work or payroll file, or one the portal deleted', () => {
		expect(isLookedFor(archivedFormFileOf({ BlobRef: 'b', Store: '1' }))).toBe(false);
		expect(isLookedFor(archivedFormFileOf({ BlobRef: 'b', Store: '2' }))).toBe(false);
		expect(isLookedFor(archivedFormFileOf({ BlobRef: 'b', Store: '3', DeletedAt: '2026-01-01' }))).toBe(false);
		expect(isLookedFor(archivedFormFileOf({ BlobRef: 'b', Store: '3' }))).toBe(true);
	});
});

describe('what was sent out', () => {
	it('reads a link and a pack by how far they got', () => {
		const stateNameOf = ({ state }: { state: { name: string } }) => state.name;
		expect(stateNameOf(archivedFormLinkOf({ FormSlug: 'emergency', OpenedAt: 'x' }))).toBe('Opened');
		expect(stateNameOf(archivedFormLinkOf({ UsedAt: 'x', OpenedAt: 'x' }))).toBe('Came back');
		expect(stateNameOf(archivedFormPackOf({ CancelledAt: 'x', CompletedAt: 'x' }))).toBe('Cancelled');
		expect(stateNameOf(archivedFormPackOf({}))).toBe('Not opened');
	});
});
