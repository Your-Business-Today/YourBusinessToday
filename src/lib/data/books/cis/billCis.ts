import type { CisDeduction } from './cisDeduction';
import type { CisRegistration } from './cisRegistration';

/** The CIS on one bill as its page shows it: the subcontractor and its standing, the deduction taken, whether it is paid, and the bill before VAT. */
export type BillCis = {
	supplierId: string | null;
	supplierName: string;
	isSubcontractor: boolean;
	registration: CisRegistration | null;
	deduction: CisDeduction | null;
	isPaid: boolean;
	amountBeforeVat: number;
};
