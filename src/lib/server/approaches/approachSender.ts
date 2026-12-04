import { companyDetails } from '$lib/data/companyDetails';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';

const approachMailbox = 'hello@yourbusiness.today';

/**
 * Who an approach email goes out as: the director who takes the meetings, at YBT's own sending address, since only
 * that domain is set up to send (James, 4 Dec 2026: "all emails come from nigel not James"). Replies still go to consulting.
 */
export const approachSender = `${salesMeetingHost.name} at ${companyDetails.tradingName} <${approachMailbox}>`;
