import { redirect } from '@sveltejs/kit';
import { salesJourneySteps } from '$lib/data/salesJourney';
import type { PageServerLoad } from './$types';

const seeOther = 303;
const [firstStep] = salesJourneySteps;

/** Sales opens straight on the journey's first step, the Pipeline, where the day's work is. */
export const load: PageServerLoad = async ({ parent }) => {
	await parent();
	redirect(seeOther, firstStep.href);
};
