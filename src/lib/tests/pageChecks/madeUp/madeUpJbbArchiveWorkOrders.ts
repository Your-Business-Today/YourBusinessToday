import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpCentre = (code: string, name: string, sortOrder: string) => ({ Code: code, Name: name, IsActive: 'true', SortOrder: sortOrder });

const madeUpOrder = (workOrderId: string, status: string, number: string, title: string, value: string, more: Record<string, string>) => ({
	WorkOrderId: workOrderId,
	ProjectId: alderRowId,
	Status: status,
	Number: number,
	Title: title,
	Value: value,
	SubcontractorId: 'mu-wo-company-1',
	CreatedAt: '2026-08-03T09:00:00.0000000+00:00',
	...more
});

const madeUpWorkOrdersTables: MadeUpExport = {
	CostCenters: [madeUpCentre('MU-BRK', 'Made-up brickwork', '1'), madeUpCentre('MU-ROOF', 'Made-up roofing', '2')],
	WorkOrders: [
		madeUpOrder('mu-wo-order-1', '1', '1', 'Made-up garden walls', '1000.0000', {
			AwardedAt: '2026-08-04T10:00:00.0000000+00:00',
			AwardedByEmail: 'director@made-up.example',
			AcceptedAt: '2026-08-05T11:00:00.0000000+00:00',
			AcceptedByName: 'Pat Mason',
			ScheduledCompletion: '2026-09-30T00:00:00.0000000+00:00',
			Scope: 'Build the made-up garden walls to the drawings.'
		}),
		madeUpOrder('mu-wo-order-2', '0', '0', 'Made-up porch draft', '400.0000', {}),
		madeUpOrder('mu-wo-order-3', '4', '2', 'Made-up rejected fence', '250.0000', {}),
		madeUpOrder('mu-wo-order-4', '3', '3', 'Made-up cancelled shed', '300.0000', {}),
		madeUpOrder('mu-wo-order-5', '1', '4', 'Made-up gutter clean', '150.0000', {})
	],
	WorkOrderLines: [
		{ WorkOrderLineId: 'mu-wo-line-1', WorkOrderId: 'mu-wo-order-1', CostCode: 'MU-BRK', Title: 'Made-up wall courses', LineTotal: '750.0000', SortOrder: '1' },
		{ WorkOrderLineId: 'mu-wo-line-2', WorkOrderId: 'mu-wo-order-1', CostCode: 'MU-ROOF', Title: 'Made-up coping', LineTotal: '250.0000', SortOrder: '2' },
		{ WorkOrderLineId: 'mu-wo-line-3', WorkOrderId: 'mu-wo-order-2', CostCode: 'MU-BRK', Title: 'Made-up porch', LineTotal: '400.0000', SortOrder: '1' }
	],
	XeroLineWorkOrderLinks: [{ WorkOrderId: 'mu-wo-order-1', ProjectId: alderRowId, XeroLedgerLineId: 'mu-wo-ledger-1', Amount: '800.0000' }],
	XeroLedgerLines: [
		{ XeroLedgerLineId: 'mu-wo-ledger-1', ProjectId: alderRowId, InvoiceTotal: '960.0000', AmountDue: '480.0000', InvoiceStatus: 'AUTHORISED', Type: 'ACCPAY' }
	],
	Subcontractors: [
		{
			SubcontractorId: 'mu-wo-company-1',
			CompanyName: 'Made-up Masonry',
			ContactName: 'Pat Mason',
			AddressLine: '9 Made-up Yard',
			Town: 'Madeton',
			Postcode: 'MU9 9ZZ',
			PaymentTermsDays: '30'
		}
	],
	DirectoryUsers: [{ Email: 'director@made-up.example', DisplayName: 'Dee Rector' }]
};

/** A made-up export of Alder Row with one released order part paid, a draft, a rejected and a cancelled order, and a live order with no lines. */
export function jbbArchiveWorkOrdersHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpWorkOrdersTables }, []);
}
