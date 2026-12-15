# Agent skills

Moved from PROJECT.md on 12 Dec 2026, so that every session no longer reads it; PROJECT.md keeps the rules and points here.

## Agent skills are prompts the connector serves, and every run is recorded

An agent skill is a written prompt a team member's own Claude runs against one project, such as the Project review (James, 10 Dec 2026: a weekly forensic review and handover pack of each client portal, so we know if it is running away or breaking). YBT calls no model: it serves the prompt and keeps the record.

- **The skills are code.** `src/lib/server/agentSkills/agentSkills.ts` lists them; each is a file in `skills/` with its key, title, purpose, prompt, starting cadence, the projects it is expected on and its `/ybt-` command. Adding one is a file and a line there; the tab, the header facts and the actions read the list, and no migration is needed.
- **Each run and each cadence is a row** (migration 0336): `agent_skill_runs` (when, who, a one-line outcome, the report link, whether it needs attention) and `agent_skill_cadences` (how often a project expects a skill; the latest row is in force, and with none the skill's starting cadence applies where it is expected, else off). Rows are never updated or deleted. Staff who can reach the project read and write them; nobody else sees a row.
- **Overdue is a count of whole days**: more days since the last run than the cadence allows (weekly 7, monthly 31, quarterly 92). A skill expected and never run, or overdue, shows as a fact on the project's header and on its *Agent skills* tab, which only the team sees, on products only.
- **The connector**: `list_agent_skills`, `read_agent_skill` (the prompt, with the project's brief when given one), `list_agent_skill_runs`, `list_agent_skills_due`, `record_agent_skill_run` and `set_agent_skill_cadence`, all staff only. A Project review run is refused without its report link. The limits are stated once in `src/lib/data/agentSkills/agentSkillRules.ts`, and `agentSkillMigration.test.ts` holds 0336 to them.

## The two portal skills

Expected on customer portals alone (`isCustomerPortal`, the project type of `docs/project-types.md`):

- **Create a customer portal** (`create_customer_portal`, `/ybt-new-portal`, cadence off): a Claude reads the reference portal and the other live portals, takes what they hold in common (the reference's copy winning), writes it into the new repository in the new company's words, keeps the template stamp's exclusion lists (`skills/portalStampLists.ts`, read from portal-template's `portals/portals.json` on 13 Dec 2026) so no client's records, wording or brand cross over, starts the skills feature with an empty list, and ends by setting the new project to the customer portal type. Its run is recorded on the new project with the pull request's link.
- **Portal drift check** (`portal_drift_check`, `/ybt-portal-drift`, monthly): a Claude compares what the type shares across the live portals and reports the files that differ and the commits one has that the others lack. It reads only, and its run is recorded with its report link on every live portal.

## Service costs from bills

**Service costs from bills** (`service_costs_from_bills`, `/ybt-service-costs`, monthly, recorded on the YourBusinessToday project): on the first working day of each month a Claude reads each service's bills for the month before into the services register (Jeremy, 14 Dec 2026; built on James's approval of 15 Dec 2026).

- **YBT's own costs are read from YBT's books** whenever the register is read (`readServiceCostsFromBooks`), matched to a service by the words in its supplier's name (`src/lib/data/books/serviceCosts/registerServices.ts`). They are never kept twice.
- **Jewel Property Serve's and Jewel PFP's bills are read through each portal's own connector**, which reads that company's Xero over its existing live connection, read only, and kept with `record_service_cost` in `books_service_costs` (0465). No new Xero connection is made: Xero takes no new custom connections since 1 Dec 2026.
- **Jewel Enterprises' and Jewel Bespoke Build's bills are typed in**, on the books' *Service costs* page or with `record_service_cost` and source `typed`.
- **Who should pay** each service is set with `set_service_payer` (`books_service_payers`); a bill paid by any other company is flagged on the page and in `read_service_costs`.
- The Claude then saves the next version of the project document *Services register* with each service's cost and who pays now.
