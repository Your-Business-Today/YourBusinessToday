import { clientsAgreement } from './clients';
import { leadsAgreement } from './leads';
import { organisationAgreement } from './organisation';
import { privacyNoticeAgreement } from './privacyNotice';
import { projectDeploysAgreement } from './projectDeploys';
import { staffRecordAgreement } from './staffRecord';
import { teamCalendarAgreement } from './teamCalendar';
import { staffRegisterAgreement } from './staffRegister';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first. */
export const agreedPages: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	projectDeploysAgreement,
	organisationAgreement,
	privacyNoticeAgreement,
	staffRegisterAgreement,
	staffRecordAgreement,
	teamCalendarAgreement
];
