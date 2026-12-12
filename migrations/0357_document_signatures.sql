-- 0357: a signer signs or declines with no login, and the signed copy is kept with its evidence.
--
-- James, 12 Dec 2026: a simple electronic signature is enough, with the email link as proof of
-- who signed, their IP address, the time and a fingerprint of what they signed; the signer's own
-- press of Sign sends the completion emails.
--
--   document_signers   what the signer typed when they signed (their name, their position and who
--                      they sign for), when they agreed to sign electronically, the address and
--                      browser they signed from, and the SHA-256 fingerprint of the version they read.
--   document_signing_requests   when the last signature came in, and which version of the
--                      document holds the signed copy with its evidence page.
--
-- A signature, once given, can never be changed: a trigger refuses any change to a signer's
-- evidence after they have signed or declined.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.document_signers
	add column if not exists signed_name text check (char_length(signed_name) between 1 and 200),
	add column if not exists signed_position text check (char_length(signed_position) between 1 and 200),
	add column if not exists signing_for text check (char_length(signing_for) between 1 and 200),
	add column if not exists agreed_to_sign_electronically_at timestamptz,
	add column if not exists answered_from_address text check (char_length(answered_from_address) between 1 and 64),
	add column if not exists answered_in_browser text check (char_length(answered_in_browser) between 1 and 500),
	add column if not exists signed_fingerprint text check (signed_fingerprint ~ '^[0-9a-f]{64}$');

alter table public.document_signing_requests
	add column if not exists completed_at timestamptz,
	add column if not exists signed_version_number integer check (signed_version_number between 1 and 9999);

create or replace function public.keep_document_signature_unchanged() returns trigger
language plpgsql as $$
begin
	if old.signed_at is null and old.declined_at is null then
		return new;
	end if;
	if (new.signed_at, new.declined_at, new.decline_reason, new.signed_name, new.signed_position, new.signing_for,
		new.agreed_to_sign_electronically_at, new.answered_from_address, new.answered_in_browser, new.signed_fingerprint, new.email)
		is distinct from
		(old.signed_at, old.declined_at, old.decline_reason, old.signed_name, old.signed_position, old.signing_for,
		old.agreed_to_sign_electronically_at, old.answered_from_address, old.answered_in_browser, old.signed_fingerprint, old.email) then
		raise exception 'A signature or a decline, once given, cannot be changed.';
	end if;
	return new;
end;
$$;

drop trigger if exists keep_document_signature_unchanged on public.document_signers;
create trigger keep_document_signature_unchanged
	before update on public.document_signers
	for each row execute function public.keep_document_signature_unchanged();

commit;

notify pgrst, 'reload schema';
