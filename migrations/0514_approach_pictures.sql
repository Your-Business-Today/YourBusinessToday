-- 0514: an approach email can carry one picture, linking to one page of ours.
--
-- Nigel's query of 21 Dec 2026 (task 7d2e89f6): outreach should be able to show a system we built, not only describe
-- it, with one picture hosted on yourbusiness.today that opens a page there. An email with no picture is unchanged and
-- still goes as plain text alone.
--
--   picture_file    the stored file's name in the approach-pictures bucket: an id and its kind, never the firm's
--   picture_width   how many pixels wide it was made
--   picture_words   what it shows, read where pictures are blocked and used as the words of the link
--   picture_link    the page on yourbusiness.today it opens
--
-- The four are given together or not at all. The limits mirror src/lib/data/approaches/approachPicture.ts, which the
-- doors check first. The bucket is private: /approach/picture/<file> serves a picture to whoever opens the email.
-- The trigger function of 0321 is widened, so an email whose picture changes after it was lined up stands down too.
--
-- Adds only: four columns that start empty, a constraint on them and a bucket. No existing row changes. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists picture_file text
	check (picture_file ~ '^[0-9a-f-]{36}\.(png|jpg|gif)$');
alter table public.prospect_approaches add column if not exists picture_width integer
	check (picture_width between 200 and 1200);
alter table public.prospect_approaches add column if not exists picture_words text
	check (char_length(picture_words) between 1 and 200);
alter table public.prospect_approaches add column if not exists picture_link text
	check (char_length(picture_link) <= 300 and picture_link like 'https://yourbusiness.today/%');

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'prospect_approaches_picture_whole') then
		alter table public.prospect_approaches add constraint prospect_approaches_picture_whole
			check (num_nulls(picture_file, picture_width, picture_words, picture_link) in (0, 4));
	end if;
end;
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('approach-pictures', 'approach-pictures', false, 204800, array['image/png', 'image/jpeg', 'image/gif'])
on conflict (id) do nothing;

create or replace function public.stand_down_rewritten_approach()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	if (new.subject, new.body, new.picture_file, new.picture_words, new.picture_link)
		is distinct from (old.subject, old.body, old.picture_file, old.picture_words, old.picture_link) then
		new.lined_up_at := null;
		new.lined_up_by := null;
	end if;
	return new;
end;
$$;

commit;

notify pgrst, 'reload schema';
