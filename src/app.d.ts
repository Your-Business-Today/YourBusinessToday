import type { Session, SupabaseClient, User } from '@supabase/supabase-js';
import type { RememberedPicks } from '$lib/server/frame/rememberedPicks';
import type { SecondStepStanding } from '$lib/server/auth/secondStep/secondStepStanding';

declare global {
	namespace App {
		interface Locals {
			supabase: SupabaseClient;
			safeGetSession: () => Promise<{ session: Session | null; user: User | null }>;
			readSecondStep: () => Promise<SecondStepStanding>;
			resolvedUser?: User | null;
			portalOrganisationId: string | null;
			rememberedPicks: RememberedPicks;
			isAwaitingAccess?: boolean;
			heldOrganisationId?: string | null;
		}
		interface PageState {
			taskSheet?: { projectId: string; taskId: string };
			isFrameDrawerOpen?: boolean;
		}
	}
}

export {};
