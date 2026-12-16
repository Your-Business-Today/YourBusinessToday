import { leadFirstTermsActions } from './leadFirstTermsActions';
import { leadNoActions } from './leadNoActions';
import type { McpAction } from '../actionTypes';

/** The first terms a lead accepts before anything is read, and what happens when it does not go ahead. */
export const leadJourneyActions: McpAction[] = [...leadFirstTermsActions, ...leadNoActions];
