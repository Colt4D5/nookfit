import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => ({
	user: event.locals.user ?? null
});
