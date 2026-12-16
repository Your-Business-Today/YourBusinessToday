import type { LeadNoRoute } from './leadNoRules';
import type { LeadMaterialCounts } from './leadMaterial';

/** The record of a lead's material deleted, as lead_data_deletions keeps it. */
export type LeadDataDeletion = {
	id: string;
	clientId: string;
	clientName: string;
	route: LeadNoRoute;
	decidedOn: string;
	deleteBy: string;
	cleared: LeadMaterialCounts;
	certificate: string;
	deletedAt: string;
	certificateSent: CertificateSent | null;
};

/** Where the certificate of deletion was emailed, and when; null until it has gone. */
export type CertificateSent = { to: string; at: string };
