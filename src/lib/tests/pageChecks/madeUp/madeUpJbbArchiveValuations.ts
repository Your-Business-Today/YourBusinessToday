import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import { keptMoment, madeUpValuationClaimTables } from './madeUpJbbArchiveValuationClaims';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const certificateContainer = 'payment-certificates';
const keptCertificatePath = `${alderRowId}/made-up-certificate-1.pdf`;

const madeUpInvoice = (id: string, number: string, status: string, more: Record<string, string>) => ({
	ValuationInvoiceId: id,
	ProjectId: alderRowId,
	Number: number,
	Status: status,
	PeriodMonth: keptMoment('2026-11-01'),
	Amount: '0.0000',
	AmountPaid: '0.0000',
	IsManual: 'false',
	ValuationClaimId: '',
	...more
});

const madeUpCertificate = (id: string, number: string, amount: string, issuedOn: string, more: Record<string, string>) => ({
	PaymentCertificateId: id,
	ProjectId: alderRowId,
	CertificateNumber: number,
	CertifiedAmount: amount,
	IssuedDate: keptMoment(issuedOn),
	ValuationClaimId: '',
	FileName: `${id}.pdf`,
	BlobRef: '',
	...more
});

const madeUpRegisterTables: MadeUpExport = {
	ValuationInvoices: [
		madeUpInvoice('mu-vi-1', '1', '2', { Amount: '16150.0000', AmountPaid: '16150.0000', ValuationClaimId: 'mu-claim-1', XeroInvoiceNumber: 'MU-INV-0101', XeroInvoiceDate: keptMoment('2026-11-08') }),
		madeUpInvoice('mu-vi-2', '2', '5', { Amount: '1200.0000', RejectionReason: 'Made-up wrong period', IsManual: 'true' }),
		madeUpInvoice('mu-vi-3', '3', '6', { Amount: '900.0000' })
	],
	PaymentCertificates: [
		madeUpCertificate('mu-pc-1', 'Made-up Interim Certificate 1', '16150.0000', '2026-11-10', {
			ValuationClaimId: 'mu-claim-1',
			BlobRef: `${certificateContainer}/${keptCertificatePath}`
		}),
		madeUpCertificate('mu-pc-2', 'Made-up Interim Certificate 2', '-1500.0000', '2026-12-01', {})
	]
};

const storedCertificate: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000801',
	archive_id: madeUpJbbArchiveId,
	container: certificateContainer,
	file_path: keptCertificatePath,
	folder_path: alderRowId,
	byte_count: 4096,
	sha256: '8'.repeat(64),
	arrived_at: '2026-12-03T15:20:00Z'
};

/** A made-up export of Alder Row's valuations, its invoices and the payment certificates issued against them. */
export function jbbArchiveValuationsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpValuationClaimTables, ...madeUpRegisterTables }, [storedCertificate]);
}
