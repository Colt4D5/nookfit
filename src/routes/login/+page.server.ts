import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import type { Actions, PageServerLoad } from './$types';

const readText = (value: FormDataEntryValue | null) =>
	value instanceof File ? '' : (value ?? '').trim();

export const load: PageServerLoad = (event) => {
	if (event.locals.user) {
		return redirect(302, '/dashboard');
	}
};

export const actions: Actions = {
	signInEmail: async (event) => {
		const formData = await event.request.formData();
		const email = readText(formData.get('email'));
		const password = readText(formData.get('password'));

		if (!email || !password) {
			return fail(400, { message: 'Enter both email and password.' });
		}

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
		const firstName = readText(formData.get('firstName'));
		const lastName = readText(formData.get('lastName'));
		const email = readText(formData.get('email'));
		const confirmEmail = readText(formData.get('confirmEmail'));
		const password = readText(formData.get('password'));

		if (!firstName || !lastName || !email || !confirmEmail || !password) {
			return fail(400, {
				message: 'Enter a first name, last name, email, confirmation email, and password.'
			});
		}

		if (email.toLowerCase() !== confirmEmail.toLowerCase()) {
			return fail(400, { message: 'Email addresses do not match.' });
		}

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
