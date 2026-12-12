import { ideaCategories, ideaLimits } from '$lib/data/ideas/ideaRules';
import { proseField, textField } from '../actionTypes';

const categoryWords = `The kind of software it would be: one of ${ideaCategories.join(', ')}`;

export const ideaIdField = textField('The idea, as list_ideas gives it as ideaId');

export const ideaProjectIdField = textField('The project on hold to move, as list_projects gives its id');

export const ideaCategoryField = { type: 'string', enum: [...ideaCategories], description: categoryWords };

export const ideaCategoryFilterField = { type: 'string', enum: [...ideaCategories], description: 'Narrow to the ideas in one category — leave out for all of them' };

export const ideaTextFields = {
	summary: textField(`The idea in one line, at most ${ideaLimits.longestSummary} characters`),
	details: proseField(`Everything known about the idea so far, at most ${ideaLimits.longestDetails} characters`)
};

export const movedIdeaTextFields = {
	summary: textField(`The idea in one line, at most ${ideaLimits.longestSummary} characters — leave out to keep the project's name`),
	details: proseField(`The detailed information, at most ${ideaLimits.longestDetails} characters — leave out to keep the project's description`)
};
