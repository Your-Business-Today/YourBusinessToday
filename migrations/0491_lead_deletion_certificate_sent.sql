-- 0491: the certificate of deletion a lead's first terms promise is sent to them, and where it went is kept.
--
-- The first terms (v1.0, "If you do not go ahead") say we delete what we read and built "and send you a
-- certificate of deletion". 0490 kept the certificate; this keeps who it was emailed to and when, beside it.
-- An address left blank means it has not gone: no contact of the lead had an email, or the email failed, and the
-- lead's page says so for a person to send it by hand.
--
-- Additive and safe to run twice.

begin;

set local lock_timeout = '10s';

alter table public.lead_data_deletions
	add column if not exists certificate_sent_to text check (char_length(certificate_sent_to) between 3 and 320),
	add column if not exists certificate_sent_at timestamptz;

commit;

notify pgrst, 'reload schema';
