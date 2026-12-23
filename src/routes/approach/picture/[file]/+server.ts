import { error } from '@sveltejs/kit';
import { isPictureFileName, pictureTypeOf } from '$lib/data/approaches/approachPicture';
import { readPictureFile } from '$lib/server/approaches/pictures/pictureFiles';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const notFound = 404;
const noSuchPicture = 'There is no picture here.';
const keptForAYear = 'public, max-age=31536000, immutable';

/** The picture in an approach email, for whoever opens it: the same address for every firm, and nothing recorded. */
export const GET: RequestHandler = async ({ params }) => {
	const type = pictureTypeOf(params.file);
	const isNamedAsKept = type !== null && isPictureFileName(params.file);
	if (!isNamedAsKept) error(notFound, noSuchPicture);
	const bytes = await readPictureFile(supabaseServiceClient(), params.file);
	if (bytes === null) error(notFound, noSuchPicture);
	return new Response(bytes, { headers: { 'content-type': type, 'cache-control': keptForAYear, 'x-content-type-options': 'nosniff' } });
};
