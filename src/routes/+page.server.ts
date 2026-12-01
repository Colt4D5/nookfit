import type { Actions } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';

export const actions = {
	classify: async ({ request }) => {
		const data = await request.formData();
		const title = data.get('title');
		const story = data.get('story');
		const summary = data.get('summary');

        if (!title || !story || !summary) {
            return fail(400, { error: 'All fields are required' });
        }
        
        // TODO: Implement classification logic for the story

        return {
            success: true,
            title,
            story,
            summary
        }
	}
} satisfies Actions;