import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { keptMoment, photoContainer, storedPhoto } from './madeUpJbbArchiveSitePhotos';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

/** The made-up report the pages are visited at. */
export const madeUpReportId = 'mu-contractors-report-3';

const madeUpUpdate = (progressUpdateId: string, title: string, workDate: string, description: string, author: string) => ({
	ProgressUpdateId: progressUpdateId,
	ProjectId: alderRowId,
	Title: title,
	Description: description,
	WorkDate: workDate,
	CreatedAt: keptMoment(workDate),
	CreatedByEmail: author
});

const reportRow = {
	ContractorsReportId: madeUpReportId,
	ProjectId: alderRowId,
	Number: '3',
	PeriodStart: '2026-11-13',
	PeriodEnd: '2026-11-19',
	ValuationNumber: 'Made-up 5',
	ProgrammeReference: 'Made-up programme rev B',
	PreparedByName: 'Made-up Pat Quill',
	IssuedTo: 'Made-up Architects LLP',
	DateOfIssue: '2026-11-20',
	LookAheadJson: JSON.stringify([
		{ text: 'Made-up first floor joists', isDone: false },
		{ text: 'Made-up scaffold adapted', isDone: true }
	]),
	Neighbours: 'Made-up letter dropped to number 12.',
	HealthAndSafety: '',
	BuildingControlLiaison: '',
	BuildingControlContact: '',
	AttendanceJson: JSON.stringify([{ workOrderId: 'mu-wo-roof', attendanceDays: null, scope: '', daysOnSite: ['2026-11-17', '2026-11-16'] }]),
	SelectedUpdateIdsJson: JSON.stringify(['mu-cr-slab', 'mu-cr-saturday', 'mu-cr-log']),
	ExcludedPhotoIdsJson: '[]',
	RewriteJson: ''
};

const reportTables: MadeUpExport = {
	ContractorsReports: [reportRow, { ...reportRow, ContractorsReportId: 'mu-contractors-report-2', Number: '2', PeriodStart: '2026-11-06', PeriodEnd: '2026-11-12' }],
	ProgressUpdates: [
		madeUpUpdate('mu-cr-slab', 'Made-up slab', '2026-11-16', '- Made-up slab poured\n- Made-up edges floated', 'pm@made-up.example'),
		madeUpUpdate('mu-cr-saturday', 'Made-up weekend', '2026-11-14', 'Made-up skip swapped', 'pm@made-up.example'),
		madeUpUpdate('mu-cr-log', 'Daily log — Made-up Morgan Lee', '2026-11-17', 'Made-up blocks laid', 'morgan@made-up.example')
	],
	ProgressPhotos: [
		{ ProgressPhotoId: 'mu-cr-photo', ProgressUpdateId: 'mu-cr-slab', FileName: 'made-up-slab.jpg', BlobRef: `${photoContainer}/updates/mu-cr-slab/made-up-slab.jpg`, SortOrder: '0' }
	],
	Workers: [{ WorkerId: 'mu-cr-worker', Name: 'Made-up Morgan Lee', ContactEmail: 'morgan@made-up.example' }],
	Timesheets: [],
	Requests: [
		{ RequestId: 'mu-cr-rfi', ProjectId: alderRowId, Kind: '0', Status: '1', Number: '4', Reference: 'RFI-004', Title: 'Made-up lintel size', ResponseDue: '2026-11-10' }
	],
	VariationOrderQuotes: [
		{ VariationOrderQuoteId: 'mu-cr-v7', ProjectId: alderRowId, Number: '7', Reference: 'VOQ-0007', Title: 'Made-up extra rooflight', Status: '1', IssuedAt: keptMoment('2026-11-02') },
		{ VariationOrderQuoteId: 'mu-cr-v6', ProjectId: alderRowId, Number: '6', Reference: 'VOQ-0006', Title: 'Made-up wider door', Status: '2', ApprovedAt: keptMoment('2026-11-17') }
	],
	ArchitectInstructions: [],
	BuildingControlCases: [
		{ BuildingControlCaseId: 'mu-cr-bc', ProjectId: alderRowId, Status: '1', BodyName: 'Made-up Building Control', ContactName: 'Made-up Sam Rye', CreatedAt: keptMoment('2026-10-01') }
	],
	WorkOrders: [{ WorkOrderId: 'mu-wo-roof', ProjectId: alderRowId, Number: '1', Status: '1', Title: 'Made-up roof covering', SubcontractorId: 'mu-cr-sub' }],
	Subcontractors: [{ SubcontractorId: 'mu-cr-sub', CompanyName: 'Made-up Roofing Ltd' }]
};

/** The archive keeping a made-up export with one project's two Contractor's Reports and the registers they read. */
export function jbbArchiveContractorsReportsHolding(): MadeUpData {
	const blobRefs = reportTables.ProgressPhotos.map((row) => row.BlobRef ?? '');
	return jbbArchiveHoldingOf({ ...projectTables, ...reportTables }, blobRefs.map((blobRef, place) => storedPhoto(place + 1, blobRef)));
}
