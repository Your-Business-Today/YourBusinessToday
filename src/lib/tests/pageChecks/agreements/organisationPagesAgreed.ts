import { organisationAgreement } from './organisation';
import { morningBriefAgreement } from './morningBrief';
import { privacyNoticeAgreement } from './privacyNotice';
import type { PageAgreement } from './pageAgreement';

/** An organisation's own pages: its page, its morning brief and its privacy notice. */
export const organisationAgreements: PageAgreement[] = [organisationAgreement, morningBriefAgreement, privacyNoticeAgreement];
