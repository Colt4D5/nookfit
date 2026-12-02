import { ORIGIN, BETTER_AUTH_SECRET } from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';

const origin = ORIGIN?.trim();
if (!origin) throw new Error('ORIGIN is not set');

const baseURL = /^[a-z][a-z\d+.-]*:/i.test(origin) ? origin : `https://${origin}`;

export const auth = betterAuth({
	baseURL,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'sqlite' }),
	emailAndPassword: { enabled: true },
	user: {
		additionalFields: {
			firstName: {
				type: 'string',
				required: true
			},
			lastName: {
				type: 'string',
				required: true
			}
		}
	},
	plugins: [
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	]
});
