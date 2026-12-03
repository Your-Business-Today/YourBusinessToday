import { repositoryDoorNames } from './siteMapRunActionNames';
import type { Project } from '$lib/server/projects/projectRecord';

type ProductCode = Pick<Project, 'id' | 'repositoryUrl' | 'defaultBranch'>;

/** Where a Claude asked how a product works finds the answer: its latest code, through the doors onto its repository. */
export function howItWorksLine(project: ProductCode): string {
	if (project.repositoryUrl === '') return '';
	const { listFolder, readFile } = repositoryDoorNames;
	const doors = `${listFolder} and ${readFile} with projectId ${project.id}`;
	return `Asked how it works, answer from its latest code, the head of ${project.defaultBranch}: ${doors} read it.`;
}
