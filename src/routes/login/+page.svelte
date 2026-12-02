<script lang="ts">
	import { enhance } from '$app/forms';
	import type { Attachment } from 'svelte/attachments';
	import Icon from '#lib/components/Icon.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let mode = $state<'login' | 'register'>('login');
	let email = $state('');
	let confirmEmail = $state('');
	let showPassword = $state(false);

	const normalize = (value: string) => value.trim().toLowerCase();
	const emailMismatch = $derived(confirmEmail !== '' && normalize(confirmEmail) !== normalize(email));

	// Re-runs whenever emailMismatch changes, so native form validation blocks mismatched submits
	const validateMatch: Attachment<HTMLInputElement> = (input) => {
		input.setCustomValidity(emailMismatch ? 'Email addresses do not match.' : '');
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
			{#if mode === 'register'}
				<div class="field">
					<label for="confirm-email">Confirm email</label>
					<input
						id="confirm-email"
						type="email"
						name="confirmEmail"
						autocomplete="off"
						aria-invalid={emailMismatch}
						aria-describedby={emailMismatch ? 'confirm-email-error' : undefined}
						bind:value={confirmEmail}
						{@attach validateMatch}
						required
					/>
					{#if emailMismatch}
						<p class="field-error" id="confirm-email-error">Email addresses do not match.</p>
					{/if}
				</div>
			{/if}
			<div class="field">
				<label for="password">Password</label>
				<div class="password-field">
					<input
						id="password"
						type={showPassword ? 'text' : 'password'}
						name="password"
						autocomplete={mode === 'login' ? 'current-password' : 'new-password'}
						minlength="8"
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
			<button class="button" data-size="lg" type="submit">
				{mode === 'login' ? 'Log in' : 'Create account'}
			</button>
		</form>

		{#if form?.message}
			<p class="auth-error" role="alert">{form.message}</p>
		{/if}
	</div>
</section>
