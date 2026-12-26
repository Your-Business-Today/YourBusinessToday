import { organisationAgreement } from './organisation';
import { morningBriefAgreement } from './morningBrief';
import { privacyNoticeAgreement } from './privacyNotice';
import { businessProfileAgreement } from './businessProfile';
import { businessFinderAgreement, businessPageAgreement } from './businesses';
import { skillSwapAdAgreement, skillSwapBoardAgreement } from './skillSwaps';
import { boardroomMeetingAgreement } from './boardroomMeetingPage';
import { boardroomAgreement } from './boardroomPage';
import { chatRoomAgreement } from './chatRoomPage';
import { companyCallFailuresAgreement } from './companyCallFailures';
import { companyCallAgreement, companyCallsAgreement, companyPhoneMessagesAgreement, companyWeeklyCallReviewAgreement } from './companyCalls';
import { companyEmailAgreement, companyInboxAgreement } from './companyInbox';
import type { PageAgreement } from './pageAgreement';

/** An organisation's own pages: its page, its morning brief, its privacy notice, its business profile, the finder and pages of other businesses, the skill swap board, a chat room, its board and a board meeting, the calls on its phone lines, and the mail sent to its own address. */
export const organisationAgreements: PageAgreement[] = [organisationAgreement, morningBriefAgreement, privacyNoticeAgreement, businessProfileAgreement, businessFinderAgreement, businessPageAgreement, skillSwapBoardAgreement, skillSwapAdAgreement, chatRoomAgreement, boardroomAgreement, boardroomMeetingAgreement, companyCallsAgreement, companyCallAgreement, companyPhoneMessagesAgreement, companyWeeklyCallReviewAgreement, companyCallFailuresAgreement, companyInboxAgreement, companyEmailAgreement];
