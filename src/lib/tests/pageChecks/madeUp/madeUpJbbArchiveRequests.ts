import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

export const overdueRfiId = 'mu-request-rfi-1';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpRequest = (requestId: string, kind: string, number: string, title: string, more: Record<string, string>) => ({
	RequestId: requestId,
	ProjectId: alderRowId,
	Kind: kind,
	Status: '1',
	Reference: '',
	Number: number,
	Title: title,
	Description: '',
	RaisedAt: keptDate('2026-10-01'),
	IssuedAt: keptDate('2026-10-02'),
	ResponseDue: '',
	RespondedAt: '',
	ClosedAt: '',
	MergedIntoRequestId: '',
	ImpliesVariation: 'false',
	CriticalPath: 'false',
	DrawingRef: '',
	Value: '',
	RaisedByEmail: 'pm@made-up.example',
	ResponseText: '',
	RespondedByEmail: '',
	...more
});

const requests = [
	madeUpRequest(overdueRfiId, '0', '1', 'Lintel size over the made-up kitchen opening', {
		Reference: 'RFI-001',
		ResponseDue: keptDate('2026-10-16'),
		CriticalPath: 'true',
		ImpliesVariation: 'true',
		Description: 'Confirm the lintel shown on the made-up drawing.',
		BasisOfQueries: 'Made-up drawing pack revision B.'
	}),
	madeUpRequest('mu-request-rfi-2', '0', '2', 'Made-up roof tile colour', {
		Reference: 'RFI-002',
		Status: '4',
		ResponseDue: keptDate('2026-10-09'),
		RespondedAt: keptDate('2026-10-08'),
		ClosedAt: keptDate('2026-10-10'),
		ResponseText: 'Use the made-up slate grey.',
		RespondedByEmail: 'architect@made-up.example'
	}),
	madeUpRequest('mu-request-rfi-3', '0', '3', 'Made-up duplicate query', {
		Reference: 'RFI-003',
		Status: '4',
		ClosedAt: keptDate('2026-10-05'),
		MergedIntoRequestId: overdueRfiId
	}),
	madeUpRequest('mu-request-general-1', '7', '4', 'Made-up skip permit', {})
];

/** The made-up requests tables, for fixtures whose records link to a request. */
export const requestTables: MadeUpExport = {
	Requests: requests,
	RequestItems: [
		{
			RequestItemId: 'mu-item-1',
			RequestId: overdueRfiId,
			Position: '1',
			DrawingRef: 'MU-101',
			MemberArea: 'Kitchen opening',
			Query: 'Is the made-up steel lintel 203 deep?',
			Response: ''
		}
	],
	RequestMessages: [
		{
			MessageId: 'mu-message-1',
			RequestId: overdueRfiId,
			AuthorName: 'Robin Ash',
			AuthorEmail: 'robin@made-up.example',
			Body: 'Looking at the made-up lintel this week.',
			PostedAt: keptDate('2026-10-12')
		}
	],
	RequestAttachments: [
		{ RequestAttachmentId: 'mu-attachment-1', RequestId: overdueRfiId, FileName: 'made-up-lintel.pdf', DrawingCode: '', RevisionLabel: '', Caption: 'Marked up' }
	]
};

/** The archive's project keeping a made-up export with one project's requests: an overdue RFI, a closed one, a merged one and a general request. */
export function jbbArchiveRequestsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...requestTables });
}
