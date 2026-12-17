import { organisationAgreement } from './organisation';
import { morningBriefAgreement } from './morningBrief';
import { privacyNoticeAgreement } from './privacyNotice';
import { businessProfileAgreement } from './businessProfile';
import { businessFinderAgreement, businessPageAgreement } from './businesses';
import { skillSwapAdAgreement, skillSwapBoardAgreement } from './skillSwaps';
import type { PageAgreement } from './pageAgreement';

/** An organisation's own pages: its page, its morning brief, its privacy notice, its business profile, the finder and pages of other businesses, and the skill swap board. */
export const organisationAgreements: PageAgreement[] = [organisationAgreement, morningBriefAgreement, privacyNoticeAgreement, businessProfileAgreement, businessFinderAgreement, businessPageAgreement, skillSwapBoardAgreement, skillSwapAdAgreement];
