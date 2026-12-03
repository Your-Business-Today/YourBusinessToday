import { newsletterWritingActions } from './newsletterWritingActions';
import { newsletterSendingActions } from './newsletterSendingActions';
import type { McpAction } from '../actionTypes';

/** YBT Weekly over the connector: written by the newsletter skill, approved by a director, sent to the mailing list. */
export const newsletterActions: McpAction[] = [...newsletterWritingActions, ...newsletterSendingActions];
