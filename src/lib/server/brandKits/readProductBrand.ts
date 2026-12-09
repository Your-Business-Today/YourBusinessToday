import { canUseOrganisationModule } from '$lib/data/organisationModuleAccess';
import { findBrandSummary } from './keepBrandSummary';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import { productBrand } from './brandKitOwner';
import { productHolder } from './brandHolder';
import { readBrandKitPage } from './readBrandKitPage';
import { readOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import type { BrandKitPage } from '$lib/brand/projections/brandKitPage';

type Named = { id: string; name: string };

/** A product's brand as its Brand tab shows it, or that its organisation's Brand is not on for the person. */
export type ProductBrandReading =
	| { isBrandOn: true; organisation: Named; kit: BrandKitPage; summary: string | null }
	| { isBrandOn: false };

const brandModule = 'brand';
const brandIsOff: ProductBrandReading = { isBrandOn: false };

/** The product's own brand read over its organisation's, when the person may use the organisation's Brand. */
export async function readProductBrand(locals: App.Locals, product: Named, organisationId: string): Promise<ProductBrandReading> {
	const access = await readOrganisationAccess(locals, organisationId);
	if (access === null) return brandIsOff;
	const organisation = { id: access.organisation.id, name: access.organisation.name };
	const switchedOn = await getSwitchedOnModules(locals.supabase, organisationId);
	const place = { organisation: access.organisation, switchedOn };
	if (!canUseOrganisationModule(access.visitor, place, brandModule)) return brandIsOff;
	const [kit, summary] = await Promise.all([
		readBrandKitPage(locals.supabase, productHolder(organisation, product)),
		findBrandSummary(locals.supabase, productBrand(product.id))
	]);
	return { isBrandOn: true, organisation, kit, summary };
}
