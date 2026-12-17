import { organisationAgreement } from './organisation';
import { morningBriefAgreement } from './morningBrief';
import { privacyNoticeAgreement } from './privacyNotice';
import { businessProfileAgreement } from './businessProfile';
import type { PageAgreement } from './pageAgreement';

/** An organisation's own pages: its page, its morning brief, its privacy notice and its business profile. */
export const organisationAgreements: PageAgreement[] = [organisationAgreement, morningBriefAgreement, privacyNoticeAgreement, businessProfileAgreement];
