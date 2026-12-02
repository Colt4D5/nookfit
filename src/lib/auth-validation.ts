import { z } from 'zod';

export const signInSchema = z.object({
	email: z.email('Enter a valid email address.').trim(),
	password: z.string().min(8, 'Password must be at least 8 characters.')
});

export const signUpSchema = z
	.object({
		firstName: z
			.string()
			.trim()
			.min(1, 'Enter your first name.')
			.max(100, 'First name must be 100 characters or fewer.'),
		lastName: z
			.string()
			.trim()
			.min(1, 'Enter your last name.')
			.max(100, 'Last name must be 100 characters or fewer.'),
		email: z.email('Enter a valid email address.').trim(),
		password: z.string().min(8, 'Password must be at least 8 characters.'),
		confirmPassword: z.string()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords do not match.',
		path: ['confirmPassword']
	});
