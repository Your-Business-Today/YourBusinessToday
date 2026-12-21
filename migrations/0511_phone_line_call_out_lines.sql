-- 0511: a phone line can be a call-out line, such as Jewel Property Serve's emergency line 1011: it rings its team at
-- any hour rather than in office hours only, and texts them every message Ellie takes. Additive and safe to run twice;
-- every line already held stays as it is.

alter table public.phone_lines add column if not exists is_call_out_line boolean not null default false;
