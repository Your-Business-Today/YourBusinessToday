import type { ChecklistAnswers } from '../checklistAnswers';
import type { ChecklistFigures } from '../checklistFigures';
import type { ChecklistItemId } from '../checklistItemTypes';

export type ItemWordingContext = { answers: ChecklistAnswers; figures: ChecklistFigures; tiedUp: string };

type ItemText = (context: ItemWordingContext) => string;

export type ItemWording = { title: ItemText; why: ItemText; how: ItemText; toolLink?: string };

export type ItemsWording = Record<ChecklistItemId, ItemWording>;
