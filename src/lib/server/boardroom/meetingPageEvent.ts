import type { RequestEvent } from '@sveltejs/kit';

/** A form posted from a meeting's own page: whose board it is on, and which meeting. */
export type MeetingPageEvent = RequestEvent<{ organisationId: string; meetingId: string }>;
