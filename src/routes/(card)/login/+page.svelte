<script lang="ts">
	import { APP_NAME } from '#lib/brand.js';
	import AuthShell from '#lib/components/AuthShell.svelte';
	import TextField from '#lib/components/TextField.svelte';
	import PasswordField from '#lib/components/PasswordField.svelte';
	import SocialButtons from '#lib/components/SocialButtons.svelte';
	import { isEmail } from '#lib/validation.js';

	let email = $state('');
	let password = $state('');
	let remember = $state(false);
	let loading = $state(false);
	let errors = $state<{ email?: string; password?: string; form?: string }>({});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const next: typeof errors = {};
		if (!isEmail(email)) next.email = 'Enter a valid email address.';
		if (!password) next.password = 'Enter your password.';
		errors = next;
		if (Object.keys(next).length) return;

		loading = true;
		try {
			// TODO: replace with your real sign-in request, e.g.
			// await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password, remember }) });
			await new Promise((r) => setTimeout(r, 900));
		} catch {
			errors = { form: 'Something went wrong. Please try again.' };
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Sign in · {APP_NAME}</title>
</svelte:head>

<AuthShell title="Sign in" subtitle="to access Mail">
	<form class="auth-form" onsubmit={handleSubmit} novalidate>
		<TextField
			id="email"
			label="Email Address"
			type="email"
			placeholder="Enter email address"
			autocomplete="email"
			bind:value={email}
			error={errors.email}
		/>

		<PasswordField
			id="password"
			label="Password"
			placeholder="Enter your password"
			autocomplete="current-password"
			bind:value={password}
			error={errors.password}
		/>

		{#if errors.form}<p class="field-error" role="alert">{errors.form}</p>{/if}

		<button type="submit" class="btn-primary" disabled={loading}>
			{loading ? 'Signing in…' : 'Sign In'}
		</button>

		<div class="form-row">
			<label class="checkbox">
				<input type="checkbox" bind:checked={remember} />
				Keep me signed in
			</label>
			<a href="/forgot-password">Forgot Password?</a>
		</div>
	</form>

	<SocialButtons heading="Sign in using" />

	<p class="switch-text">Don't have a {APP_NAME} account? <a href="/signup">Sign Up</a></p>
</AuthShell>
