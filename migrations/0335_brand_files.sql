-- 0335: a product's and an organisation's brand files, platform by platform.
--
-- A brand keeps its files as the documents of its product or organisation,
-- filed in the Brand section: a logo, a site icon, a link preview, a brand
-- sheet, a social media kit, and each platform's profile picture, header and
-- cover at the size that platform asks for
-- (src/lib/brand/files/brandFileSlots.ts names every one). So a document says
-- which brand file it is, and a picture the size it was made at:
--
--   project_documents.brand_slot      the brand file it is, such as x-header
--   project_documents.width_pixels    a picture's width as made
--   project_documents.height_pixels   a picture's height as made
--
-- and a document may now also be an SVG drawing, a GIF or a ZIP, which logos
-- and social kits come as (src/lib/projectDocuments/documentLimits.ts lists
-- the same types). The type checks of 0268 and 0282 are replaced by wider
-- ones under the same names, and the bucket takes the same types.
--
-- Additive and safe to re-run: no row's value changes.

begin;

alter table public.project_documents add column if not exists brand_slot text;
alter table public.project_documents add column if not exists width_pixels integer;
alter table public.project_documents add column if not exists height_pixels integer;

alter table public.project_documents drop constraint if exists project_documents_brand_slot_check;
alter table public.project_documents add constraint project_documents_brand_slot_check
	check (brand_slot ~ '^[a-z0-9-]{1,60}$');

alter table public.project_documents drop constraint if exists project_documents_picture_size_check;
alter table public.project_documents add constraint project_documents_picture_size_check
	check ((width_pixels is null) = (height_pixels is null) and width_pixels between 1 and 20000 and height_pixels between 1 and 20000);

alter table public.project_documents drop constraint if exists project_documents_mime_type_check;
alter table public.project_documents add constraint project_documents_mime_type_check
	check (mime_type in ('text/markdown', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain', 'text/csv', 'image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif', 'application/zip', 'application/x-zip-compressed'));

alter table public.project_document_versions drop constraint if exists project_document_versions_mime_type_check;
alter table public.project_document_versions add constraint project_document_versions_mime_type_check
	check (mime_type in ('text/markdown', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain', 'text/csv', 'image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif', 'application/zip', 'application/x-zip-compressed'));

create index if not exists project_documents_brand_files
	on public.project_documents (brand_slot) where brand_slot is not null;

update storage.buckets
set allowed_mime_types = array['text/markdown', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain', 'text/csv', 'image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif', 'application/zip', 'application/x-zip-compressed']
where id = 'project-documents';

commit;

notify pgrst, 'reload schema';
