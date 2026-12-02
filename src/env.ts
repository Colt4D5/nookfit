import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	TYPESAFE_API_KEY: { description: 'API key for TypeSafe AI.' },
	DATABASE_URL: {
		description:
			'The database connection string. Falls back to `TURSO_DATABASE_URL` (set by the Vercel Turso integration).',
		schema: (value: string | undefined) => value?.trim() || undefined
	},
	DATABASE_AUTH_TOKEN: {
		description:
			'Optional authentication token for a remote libSQL database. Falls back to `TURSO_AUTH_TOKEN`.',
		schema: (value: string | undefined) => value?.trim() || undefined
	},
	TURSO_DATABASE_URL: {
		description: 'Turso database URL, provided by the Vercel Turso integration.',
		schema: (value: string | undefined) => value?.trim() || undefined
	},
	TURSO_AUTH_TOKEN: {
		description: 'Turso auth token, provided by the Vercel Turso integration.',
		schema: (value: string | undefined) => value?.trim() || undefined
	},
	ORIGIN: {
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.'
	},
	BETTER_AUTH_SECRET: {
		description: 'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).'
	}
});
