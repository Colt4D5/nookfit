import { page } from 'vitest/browser';
import { beforeEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import SiteHeader from './SiteHeader.svelte';

describe('SiteHeader theme toggle', () => {
	beforeEach(() => {
		localStorage.removeItem('nookfit-theme');
		document.documentElement.dataset.theme = 'light';
	});

	it('toggles and persists dark mode', async () => {
		render(SiteHeader);

		const toggle = page.getByRole('button', { name: 'Switch to dark mode' });
		await expect.element(toggle).toHaveAttribute('aria-pressed', 'false');

		await toggle.click();

		await expect
			.element(page.getByRole('button', { name: 'Switch to light mode' }))
			.toHaveAttribute('aria-pressed', 'true');
		expect(document.documentElement.dataset.theme).toBe('dark');
		expect(localStorage.getItem('nookfit-theme')).toBe('dark');
	});

	it('uses a saved theme on mount', async () => {
		localStorage.setItem('nookfit-theme', 'dark');
		document.documentElement.dataset.theme = 'dark';

		render(SiteHeader);

		await expect
			.element(page.getByRole('button', { name: 'Switch to light mode' }))
			.toHaveAttribute('aria-pressed', 'true');
	});

	it('hides marketing navigation for an authenticated user', async () => {
		render(SiteHeader, {
			user: {
				id: 'user-1',
				name: 'Ada Lovelace',
				email: 'ada@example.com',
				emailVerified: true,
				image: null,
				createdAt: new Date(),
				updatedAt: new Date()
			}
		});

		await expect.element(page.getByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
	});
});
