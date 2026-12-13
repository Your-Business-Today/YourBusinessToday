import { legacyArchiveActions } from './legacyArchiveActions';
import { legacyArchiveFileActions } from './legacyArchiveFileActions';
import { legacyArchiveReadActions } from './legacyArchiveReadActions';
import { projectDocumentActions } from './projectDocumentActions';
import { projectVideoActions } from './projectVideoActions';
import { searchProjectLibraryAction } from './projectLibrarySearchAction';
import type { McpAction } from '../actionTypes';

/**
 * The connector actions on what a project keeps: its videos and documents for its people to learn from, the search over
 * both, and the legacy archive of a shut-down system's whole export, taken in and read.
 */
export const projectLibraryActions: McpAction[] = [...projectVideoActions, ...projectDocumentActions, searchProjectLibraryAction, ...legacyArchiveActions, ...legacyArchiveReadActions, ...legacyArchiveFileActions];
