import { fail } from '@sveltejs/kit';
import { salesSkillTitles } from '$lib/data/salesSkills/salesSkillKeys';
import { salesSkillFields, type SalesSkillWording } from '$lib/data/salesSkills/salesSkillRules';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { readSalesSkills } from '$lib/server/salesSkills/readSalesSkills';
import { restoreSalesSkillVersion, saveSalesSkill } from '$lib/server/salesSkills/saveSalesSkill';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;

/** The sales skills our approach emails are written to, with every wording each has had. Staff only. */
export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	return { skills: await readSalesSkills(locals.supabase) };
};

export const actions = {
	save: async ({ locals, request }) => {
		const staffMember = await requireStaff(locals);
		const formData = await request.formData();
		const given = {
			key: String(formData.get(salesSkillFields.key) ?? ''),
			wording: String(formData.get(salesSkillFields.wording) ?? '')
		};
		return outcomeOf(await saveSalesSkill(locals.supabase, given, staffMember.id));
	},
	restore: async ({ locals, request }) => {
		const staffMember = await requireStaff(locals);
		const formData = await request.formData();
		const versionId = String(formData.get(salesSkillFields.versionId) ?? '');
		return outcomeOf(await restoreSalesSkillVersion(locals.supabase, versionId, staffMember.id));
	}
} satisfies Actions;

function outcomeOf(saved: SalesSkillWording | string) {
	if (typeof saved === 'string') return fail(badRequest, { message: saved });
	return { message: `Saved "${salesSkillTitles[saved.key]}". The next approach email drafted is written to it.` };
}
