import { agentSkillRunLimits } from '$lib/data/agentSkills/agentSkillRules';
import { registerServices } from '$lib/data/books/serviceCosts/registerServices';

export const serviceCostsKey = 'service_costs_from_bills';

const { longestOutcome } = agentSkillRunLimits;

const supplierWords = registerServices.map((service) => `- ${service.key}: ${service.supplierWords.join(', ')}`).join('\n');

const beforeYouStart = `How to read the month's service costs into the services register. Follow every line.

What it is. On the first working day of each month, each service's cost and the company that paid it are read from the companies' bills for the month before, so the services register shows what each company pays without anyone typing it, and a cost paid by the wrong company is flagged. It reads the portals and writes nothing to them or to Xero.

Before you start.
1. The month is last month, written as 2026-11, unless the person names another.
2. Run list_organisations for the ids of Your Business Today, Jewel Property Serve, Jewel Passive Fire Protection, Jewel Enterprises and Jewel Bespoke Build.
3. Run read_service_costs with Your Business Today's organisationId and the month. YBT's own costs are already on it, read from YBT's books: never record them.`;

const readingThePortals = `Reading the portals. Each portal reads its company's Xero through its own live connection. Use that portal's connector, read only: never run a write through it, and never touch, delete or recreate a Xero connection. A portal whose connector you do not have is said in the outcome, and nothing is recorded for it.
A bill belongs to a service when its supplier's name carries one of these words:
${supplierWords}
1. Jewel Property Serve (its portal's connector): list_supplier_bills with search set to each word, keeping the bills whose BillDate falls in the month; then list_card_payments the same way, by SpentOn. Record each with record_service_cost: source jewel_property_serve_xero, payerOrganisationId Jewel Property Serve's id, billedOn the date, amount the GrossAmount or Total, billReference the BillNumber or Reference.
2. Jewel PFP (its portal's connector): list_job_costs with search set to each word, keeping the costs whose IncurredOn falls in the month. Record each with source jewel_pfp_xero, payerOrganisationId Jewel Passive Fire Protection's id, amount the NetAmount, billReference the XeroBillNumber.
3. Jewel Enterprises and Jewel Bespoke Build are not read: ask the person for any bill from these services they hold, and record each only as they give it, with source typed.
Recording a bill again replaces it, so a month read twice is not counted twice.`;

const fillingTheRegister = `Filling in the register.
1. Run read_service_costs again for the month.
2. Read the YourBusinessToday project's document "Services register" with read_project_document, and keep its next version with update_project_document. Under each service's heading, set "Cost" to the month's total and the date it was read, and "Who pays now" to the companies that paid it. Where a service is paid by the wrong company, add a line "Flag: paid by <company>, should be paid by <company>". Change no other line, and add a version line saying what changed.
3. Who should pay is set only on the person's word, with set_service_payer.`;

const recordingTheRun = `Record the run with record_agent_skill_run, the key ${serviceCostsKey}, on the YourBusinessToday project, with:
- outcome: one line, at most ${longestOutcome} characters: the month, the services read, any portal not read, and the services paid by the wrong company.
- needsAttention: true when any service is paid by the wrong company or a portal could not be read, false otherwise.
How often: monthly. If list_agent_skills shows no cadence for it on the project, set it with set_agent_skill_cadence to monthly.`;

/** The monthly reading of the services' bills, whole, as a Claude follows it. */
export const serviceCostsPrompt = [beforeYouStart, readingThePortals, fillingTheRegister, recordingTheRun].join('\n\n');
