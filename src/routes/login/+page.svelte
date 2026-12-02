<script lang="ts">
	import { enhance } from '$app/forms';
	import type { Attachment } from 'svelte/attachments';
	import Icon from '#lib/components/Icon.svelte';
	import { signUpSchema } from '#lib/auth-validation.ts';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let mode = $state<'login' | 'register'>('login');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let showPassword = $state(false);

	const passwordMismatch = $derived(
		confirmPassword !== '' && password !== confirmPassword
	);

	// Re-runs whenever passwordMismatch changes, so native form validation blocks mismatched submits
	const validatePasswordMatch: Attachment<HTMLInputElement> = (input) => {
		input.setCustomValidity(passwordMismatch ? 'Passwords do not match.' : '');
	};

	const validateRegisterForm: Attachment<HTMLFormElement> = (formElement) => {
		const handleSubmit = (event: SubmitEvent) => {
			if (mode !== 'register') return;

			const result = signUpSchema.safeParse({
				firstName: new FormData(formElement).get('firstName'),
				lastName: new FormData(formElement).get('lastName'),
				email,
				password,
				confirmPassword
			});

			if (!result.success) {
				event.preventDefault();
				const issue = result.error.issues[0];
				const fieldName = issue?.path[0];
				if (typeof fieldName === 'string') {
					const field = formElement.elements.namedItem(fieldName);
					if (field instanceof HTMLInputElement) {
						field.setCustomValidity(issue.message);
						field.reportValidity();
						field.setCustomValidity('');
					}
				}
			}
		};

		formElement.addEventListener('submit', handleSubmit);
		return () => formElement.removeEventListener('submit', handleSubmit);
	};
</script>

<svelte:head>
	<title>Log in or register - NookFit</title>
</svelte:head>

<section class="auth-page wrap" aria-labelledby="auth-title">
	<div class="auth-card">
		<div class="auth-heading">
			<p class="eyebrow">NookFit account</p>
			<h1 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
			<p>
				{mode === 'login'
					? 'Sign in to open your writing dashboard.'
					: 'Start organizing your books and genre research.'}
			</p>
		</div>

		<div class="auth-tabs" aria-label="Account options">
			<button
				type="button"
				class={{ active: mode === 'login' }}
				aria-pressed={mode === 'login'}
				onclick={() => (mode = 'login')}
			>
				Log in
			</button>
			<button
				type="button"
				class={{ active: mode === 'register' }}
				aria-pressed={mode === 'register'}
				onclick={() => (mode = 'register')}
			>
				Register
			</button>
		</div>

		<form
			class="auth-form"
			method="post"
			action={mode === 'login' ? '?/signInEmail' : '?/signUpEmail'}
			use:enhance
			{@attach validateRegisterForm}
		>
			{#if mode === 'register'}
				<div class="name-fields">
					<label>
						First name
						<input name="firstName" autocomplete="given-name" required />
					</label>
					<label>
						Last name
						<input name="lastName" autocomplete="family-name" required />
					</label>
				</div>
			{/if}
			<label>
				Email
				<input type="email" name="email" autocomplete="email" bind:value={email} required />
			</label>
			<div class="field">
				<label for="password">Password</label>
				<div class="password-field">
					<input
						id="password"
						type={showPassword ? 'text' : 'password'}
						name="password"
						autocomplete={mode === 'login' ? 'current-password' : 'new-password'}
						minlength="8"
						bind:value={password}
						required
					/>
					<button
						class="password-toggle"
						type="button"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						aria-pressed={showPassword}
						onclick={() => (showPassword = !showPassword)}
					>
						<Icon name={showPassword ? 'eye-off' : 'eye'} />
					</button>
				</div>
			</div>
			{#if mode === 'register'}
				<div class="field">
					<label for="confirm-password">Confirm password</label>
					<input
						id="confirm-password"
						type={showPassword ? 'text' : 'password'}
						name="confirmPassword"
						autocomplete="new-password"
						minlength="8"
						aria-invalid={passwordMismatch}
						aria-describedby={passwordMismatch ? 'confirm-password-error' : undefined}
						bind:value={confirmPassword}
						{@attach validatePasswordMatch}
						required
					/>
					{#if passwordMismatch}
						<p class="field-error" id="confirm-password-error">Passwords do not match.</p>
					{/if}
				</div>
			{/if}
			<button class="button" data-size="lg" type="submit">
				{mode === 'login' ? 'Log in' : 'Create account'}
			</button>
		</form>

		{#if form?.message}
			<p class="auth-error" role="alert">{form.message}</p>
		{/if}
	</div>
</section>
