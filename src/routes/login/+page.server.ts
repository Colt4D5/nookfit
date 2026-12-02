import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import { signInSchema, signUpSchema } from '#lib/auth-validation.ts';
import type { Actions, PageServerLoad } from './$types';

const readText = (value: FormDataEntryValue | null) =>
	value instanceof File ? '' : (value ?? '').trim();
const readPassword = (value: FormDataEntryValue | null) =>
	value instanceof File ? '' : (value ?? '');

export const load: PageServerLoad = (event) => {
	if (event.locals.user) {
		return redirect(302, '/dashboard');
	}
};

export const actions: Actions = {
	signInEmail: async (event) => {
		const formData = await event.request.formData();
		const parsed = signInSchema.safeParse({
			email: readText(formData.get('email')),
			password: readPassword(formData.get('password'))
		});

		if (!parsed.success) {
			return fail(400, { message: parsed.error.issues[0]?.message ?? 'Invalid sign-in details.' });
		}

		const { email, password } = parsed.data;

		try {
			await auth.api.signInEmail({
				headers: event.request.headers,
				body: {
					email,
					password,
					callbackURL: '/dashboard'
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Sign-in failed.' });
			}
			return fail(500, { message: 'Unexpected error. Please try again.' });
		}

		return redirect(302, '/dashboard');
	},
	signUpEmail: async (event) => {
		const formData = await event.request.formData();
		const parsed = signUpSchema.safeParse({
			firstName: readText(formData.get('firstName')),
			lastName: readText(formData.get('lastName')),
			email: readText(formData.get('email')),
			password: readPassword(formData.get('password')),
			confirmPassword: readPassword(formData.get('confirmPassword'))
		});

		if (!parsed.success) {
			return fail(400, { message: parsed.error.issues[0]?.message ?? 'Invalid registration details.' });
		}

		const { firstName, lastName, email, password } = parsed.data;

		try {
			await auth.api.signUpEmail({
				headers: event.request.headers,
				body: {
					name: `${firstName} ${lastName}`,
					email,
					password,
					firstName,
					lastName,
					callbackURL: '/dashboard'
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Registration failed.' });
			}
			return fail(500, { message: 'Unexpected error. Please try again.' });
		}

		return redirect(302, '/dashboard');
	}
};
