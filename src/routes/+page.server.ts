import type { Actions } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';
import { classifyChapter } from '#lib/services/jev.ts';
import { CLASSIFICATIONS } from '#lib/utils/genres.ts';

export const actions = {
	classify: async ({ request }) => {
		const data = await request.formData();
		const title = data.get('title')?.toString();
		const story = data.get('story')?.toString();
		const summary = data.get('summary')?.toString();

        if (!title || !story || !summary) {
            return fail(400, { error: 'All fields are required' });
        }

		try {
			const genres = Object.values(CLASSIFICATIONS.genres).map(({ name }) => name);
			const subgenres = Object.values(CLASSIFICATIONS.subgenres).map(({ name }) => name);
			const classification = await classifyChapter({
				title,
				story,
				summary,
				genres,
				subgenres
			});

			return {
				success: true,
				title,
				story,
				summary,
				classification
			};
		} catch (error) {
			console.error(error);
			return fail(500, {
				error: 'Unable to classify the story.',
				title,
				story,
				summary
			});
		}
	}
} satisfies Actions;