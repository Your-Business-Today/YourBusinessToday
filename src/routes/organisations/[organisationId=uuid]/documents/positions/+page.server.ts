import { loadContractPositions, positionPageActions } from '$lib/server/contractPositions/positionPageActions';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => loadContractPositions(event);

export const actions = positionPageActions satisfies Actions;
