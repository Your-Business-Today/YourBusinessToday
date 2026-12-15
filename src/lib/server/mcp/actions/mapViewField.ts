import { mapViews } from '$lib/data/workflowMap/currentMap';

/** The map to read: one of the two filed stages, or Current, which is worked out between them. */
export const mapViewField = {
	type: 'string',
	enum: [...mapViews],
	description:
		'before (the business as we find it), current (the business today, worked out and never filed) or after (the AI-first map: the business with our products in it)'
};
