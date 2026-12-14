import { matchesProjectStatusFilter, type ProjectStatusFilter } from './projectStatusFilter';
import type { ProjectStatus } from './projectStatus';

/** What the projects page is narrowed to: a status and words from the name. */
export type ProjectListFilters = {
	status: ProjectStatusFilter;
	searchText: string;
};

export type FilterableProject = { name: string; status: ProjectStatus };

export function matchesProjectListFilters(project: FilterableProject, filters: ProjectListFilters): boolean {
	const matchesStatus = matchesProjectStatusFilter(project.status, filters.status);
	const matchesSearch = project.name.toLowerCase().includes(filters.searchText.trim().toLowerCase());
	return matchesStatus && matchesSearch;
}
