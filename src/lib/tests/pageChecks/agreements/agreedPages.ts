import { clientsAgreement } from './clients';
import { leadsAgreement } from './leads';
import { projectDeploysAgreement } from './projectDeploys';
import { organisationAgreement } from './organisation';
import { staffRecordAgreement } from './staffRecord';
import { staffRegisterAgreement } from './staffRegister';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first. */
export const agreedPages: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	projectDeploysAgreement,
	organisationAgreement,
	staffRegisterAgreement,
	staffRecordAgreement
];
