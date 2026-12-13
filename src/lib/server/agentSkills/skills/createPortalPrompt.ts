import { portalStampListLines } from './portalStampLists';
import { projectTypeKeys } from '$lib/data/projectTypes/projectType';

export const createPortalKey = 'create_customer_portal';

const beforeYouStart = `How to create a customer portal. Follow every line.

What it is. A new company's portal, made from the customer portals already live, with no template in between. The live portals are the truth: you read them, take what they hold in common and write it into the new repository in the new company's words. Where two live portals disagree, the reference portal's copy wins. It ends with the new project on YBT set to the customer portal type.

Before you start.
1. The type. Run list_project_types: it names the customer portal type's reference project. Run list_projects with projectType ${projectTypeKeys.customerPortal} for the live portals, and read_project on each for its repository.
2. The new company. Ask the person for the company's name, its web domain, what it does in a sentence, the roles its people work in, and the new repository's name. Ask only what they have not told you.
3. The project. If the new company has no project on YBT yet, raise it with create_project on the person's yes, naming the new repository.
4. The kit. The new repository is set up as a business portal by the project-process kit (bootstrap.sh --type portal, as its project-setup skill says). Follow that for the kit's own files; this prompt is about the portal's code.`;

const whatToTake = `What to take.
A. Clone the reference portal and each other live portal, shallow.
B. Take a file into the new portal when the live portals hold it in common: every live portal has it, or the reference has it and it is not one company's own. Where their copies differ, take the reference's copy.
C. Keep each client's things where they belong. These lists are the guardrail, so nothing of one client's reaches another:
${portalStampListLines()}
D. Put the new company's words in: its name, domain, namespace and code in place of the reference's, everywhere a carried file names them. Then search the new repository for every other live portal's company name, domain, namespace and people's names, and take out each one you find. None may remain.
E. Skills are never shared. A portal's AI skills are written by the client using it. The new portal gets the skills feature with an empty list: never copy a skill's name, wording or history from any portal.
F. No client's records, documents, emails, figures or brand cross over: no seed data, no logos, no colours, no example rows taken from a live portal.`;

const finishing = `Finishing.
1. Build and test the new repository as its own instructions say, and push it as a pull request.
2. Set the new project's type: update_project_details with its projectId and projectType ${projectTypeKeys.customerPortal}.
3. Show the person what was taken, what was written fresh and what was left out, with the pull request.
4. Record the run only once the person has seen it: record_agent_skill_run with the new project's projectId, the key ${createPortalKey}, a one-line outcome, and the pull request's link as reportUrl.`;

/** Create a customer portal, whole, as a Claude follows it. */
export const createPortalPrompt = [beforeYouStart, whatToTake, finishing].join('\n\n');
