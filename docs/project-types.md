# Project types

James, 13 Dec 2026: the Portal Template project is closed and each project is tagged with its type instead. The live products of a type are the truth; nothing sits between them.

- **A type is a row** in `project_types` (migration 0400): its `key`, which the code names it by (`projectTypeKeys` in `src/lib/data/projectTypes/projectType.ts`), its name, and its **reference project**, the product whose copy wins when two of the type disagree. The first type is *customer portal*, with Jewel PFP Portal as its reference. A new type is a migration row.
- **A project's type** is `projects.project_type`, set on the project's Edit form and by `update_project_details` (`projectType`, a key; an empty string clears it). Jewel Bespoke Build's portal is archived and has no type.
- **The reference** is chosen by staff alone: *Make the reference of its type* in the project's menu, or `make_project_type_reference`.
- **Readings**: the project header names the type and links its reference; `read_project` says it; `list_projects` names each project's type and narrows to one with `projectType`; `list_project_types` lists them all.
- Every reader of the types on a page's path answers empty until 0400 has run (`projectTypesOrNoneYet`).
