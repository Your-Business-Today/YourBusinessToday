-- 0299: the sample-site pitch to a lead flagged for a website pitch is told on its history, step by step.
--
-- Story 1a9c47de, task 6ed916e8: on a Prospect whose website checked out weak we build a sample site, send it,
-- and book a meeting. Each step is a client event, so the history is the one place the pitch is kept and where
-- a lead stands is read from its latest step: pitch_sample_built (detail: the sample's link),
-- pitch_sample_sent (when, and to whom) and pitch_meeting_booked (the day). The check is put back from the
-- newest migration that set it (0261) with every kind it held and the three added last, so no row already there
-- changes or fails it, and running this again changes nothing.
--
-- Quick on the live site, as 0261 is: it gives up in seconds rather than hold the site behind the table's lock.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.client_events drop constraint if exists client_events_kind_check;
alter table public.client_events add constraint client_events_kind_check
	check (kind in (
		'stage_moved',
		'contact_added',
		'contact_invited',
		'contact_removed',
		'administrator_changed',
		'project_assigned',
		'request_raised',
		'request_decided',
		'request_promoted',
		'build_dispatched',
		'build_live',
		'enquiry_received',
		'lead_added',
		'profile_researched',
		'approach_drafted',
		'person_added',
		'appointments_imported',
		'officers_imported',
		'grouped_under',
		'person_researched',
		'sighted',
		'client_set_up',
		'context_confirmed',
		'owner_changed',
		'workflow_map_confirmed',
		'renamed',
		'pitch_sample_built',
		'pitch_sample_sent',
		'pitch_meeting_booked'
	));

commit;
