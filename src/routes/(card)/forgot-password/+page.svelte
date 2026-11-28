<script lang="ts">
	import { APP_NAME } from '#lib/brand.js';
	import AuthShell from '#lib/components/AuthShell.svelte';
	import TextField from '#lib/components/TextField.svelte';
	import { isEmail } from '#lib/validation.js';

	let email = $state('');
	let error = $state<string | undefined>();
	let loading = $state(false);
	let sent = $state(false);
	let cooldown = $state(0);

	async function sendLink() {
		loading = true;
		try {
			// TODO: replace with your real request, e.g.
			// await fetch('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
			await new Promise((r) => setTimeout(r, 900));
			sent = true;
			startCooldown();
		} catch {
			error = 'Something went wrong. Please try again.';
		} finally {
			loading = false;
		}
	}

	function startCooldown() {
		cooldown = 30;
		const t = setInterval(() => {
			cooldown -= 1;
			if (cooldown <= 0) clearInterval(t);
		}, 1000);
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		error = isEmail(email) ? undefined : 'Enter a valid email address.';
		if (error) return;
		await sendLink();
	}
</script>

<svelte:head>
	<title>Forgot password · {APP_NAME}</title>
</svelte:head>

{#if !sent}
	<AuthShell
		title="Forgot password"
		subtitle="Enter the email address you used when you joined and we’ll send you an OTP to reset your password."
	>
		{#snippet top()}
			<a href="/login" class="back-btn" aria-label="Back to Sign in">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
					<path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</a>
		{/snippet}

		<form class="auth-form reset-form" onsubmit={handleSubmit} novalidate>
			<TextField
				id="email"
				label="Email Address"
				type="email"
				placeholder="Enter email address"
				autocomplete="email"
				bind:value={email}
				{error}
			/>

			<button type="submit" class="btn-primary" disabled={loading}>
				{loading ? 'Sending…' : 'Continue'}
			</button>
		</form>

		<p class="switch-text">Remember your password? <a href="/login">Sign In</a></p>
	</AuthShell>
{:else}
	<AuthShell title="Check your email">
		<div class="sent">
			<div class="icon" aria-hidden="true">
				<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
					<rect x="3" y="5" width="18" height="14" rx="2" />
					<path d="m3 7 9 6 9-6" />
				</svg>
			</div>
			<p>
				We've sent a one-time code (OTP) to <strong>{email}</strong>. Use it to reset your password.
			</p>
			<p class="muted">Didn't get it? Check your spam folder or resend the email.</p>

			<a href="/login" class="btn-primary as-link">Back to Sign in</a>

			<button type="button" class="resend" disabled={loading || cooldown > 0} onclick={sendLink}>
				{#if loading}
					Sending…
				{:else if cooldown > 0}
					Resend email in {cooldown}s
				{:else}
					Resend email
				{/if}
			</button>

			<button type="button" class="resend" onclick={() => (sent = false)}>Use a different email</button>
		</div>
	</AuthShell>
{/if}

<style>
	.back-btn {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		margin-bottom: clamp(20px, 5vh, 44px);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text);
		transition:
			background 0.2s var(--ease-out),
			transform 0.2s var(--ease-out);
	}

	.back-btn:hover {
		background: var(--surface-hover);
		transform: translateX(-3px);
		text-decoration: none;
	}

	.back-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}

	.reset-form {
		gap: clamp(20px, 4vh, 32px);
	}

	.sent {
		display: flex;
		flex-direction: column;
		gap: 16px;
		margin-top: 24px;
	}

	.icon {
		display: grid;
		place-items: center;
		width: 56px;
		height: 56px;
		border-radius: 14px;
		background: rgb(65 105 245 / 0.15);
		color: var(--link);
	}

	.sent p {
		margin: 0;
		font-size: 15px;
		line-height: 1.6;
	}

	.muted {
		color: var(--muted);
	}

	.as-link {
		display: grid;
		place-items: center;
		margin-top: 8px;
		text-decoration: none;
	}

	.as-link:hover {
		text-decoration: none;
	}

	.resend {
		align-self: flex-start;
		padding: 0;
		border: 0;
		background: none;
		color: var(--link);
		font: inherit;
		font-size: 15px;
		cursor: pointer;
	}

	.resend:disabled {
		color: var(--muted);
		cursor: default;
	}
</style>
