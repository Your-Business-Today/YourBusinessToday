import { autocompleteRegisterAgreement } from './autocompleteRegister';
import { projectDocumentAgreement } from './documentSigning';
import { ideasAgreement } from './ideas';
import { myBoardAgreement } from './myBoard';
import { projectBoardAgreement } from './projectBoard';
import { projectDeploysAgreement } from './projectDeploys';
import { projectErrorsAgreement } from './projectErrors';
import { projectGoalsAgreement } from './projectGoals';
import { projectStagedAgreement } from './projectStaged';
import { projectSiteMapAgreement } from './projectSiteMap';
import { projectsAgreement } from './projects';
import type { PageAgreement } from './pageAgreement';

/** The projects list, the person's own board of every project, a project's board, goals, deploys, errors, site map, staged work and documents, ideas, and the autocomplete register. */
export const projectAgreements: PageAgreement[] = [
	projectsAgreement,
	projectBoardAgreement,
	projectDeploysAgreement,
	projectErrorsAgreement,
	projectGoalsAgreement,
	projectSiteMapAgreement,
	projectStagedAgreement,
	projectDocumentAgreement,
	ideasAgreement,
	myBoardAgreement,
	autocompleteRegisterAgreement
];
