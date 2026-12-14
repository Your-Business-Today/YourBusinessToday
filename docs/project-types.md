# Project types

James, 13 Dec 2026: the Portal Template project is closed and each project is tagged with its type instead. The live products of a type are the truth; nothing sits between them.

- **A type is a row** in `project_types` (migration 0400): its `key`, which the code names it by (`projectTypeKeys` in `src/lib/data/projectTypes/projectType.ts`), its name, and its **reference project**, the product whose copy wins when two of the type disagree. The first type is *customer portal*, with Jewel PFP Portal as its reference. A new type is a migration row.
- **A project's type** is `projects.project_type`, set on the project's Edit form and by `update_project_details` (`projectType`, a key; an empty string clears it). Jewel Bespoke Build's portal is archived and has no type.
- **The reference** is chosen by staff alone: *Make the reference of its type* in the project's menu, or `make_project_type_reference`.
- **Readings**: the project header names the type and links its reference; `read_project` says it; `list_projects` names each project's type and narrows to one with `projectType`; `list_project_types` lists them all.
- Every reader of the types on a page's path answers empty until 0400 has run (`projectTypesOrNoneYet`).

## A shared fault is one FIX per product, raised at once

A fault in what a type shares is raised once, with `create_task` and `sharedByType` true or the tick on the Bugs tab's raise form, and the same FIX lands on every other product of the type that is scoping, building, testing or in maintenance; one on hold, complete or closed gets none. Each copy carries the same details with its own repository named, and all of them carry the first one's id in `tasks.shared_fault_id` (migration 0401), so `read_task` on any of them lists the others and where each stands. Each is fixed in its own repository by its own pull request; nothing goes through a template.

## Making and comparing products of a type

A new customer portal is made, and the live ones compared, by the two portal agent skills in `docs/agent-skills.md`; the exclusion lists they keep are in `src/lib/server/agentSkills/skills/portalStampLists.ts`.
