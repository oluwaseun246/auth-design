<script lang="ts">
	import { APP_NAME, COMPANY_NAME } from '#lib/brand.js';
	import { tick } from 'svelte';
	import Logo from '#lib/components/Logo.svelte';
	import TextField from '#lib/components/TextField.svelte';
	import PasswordField from '#lib/components/PasswordField.svelte';
	import SocialButtons from '#lib/components/SocialButtons.svelte';
	import { isEmail, passwordStrength } from '#lib/validation.js';
	import panelBg from '#lib/assets/slider_bg.svg';
	import avatars from '#lib/assets/Avatars.svg';
	import illustration from '#lib/assets/signup_illus.svg';

	const year = new Date().getFullYear();

	// Step 1 collects the email (as in the design); step 2 finishes the account.
	let step = $state<'email' | 'details'>('email');

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let confirm = $state('');
	let agree = $state(false);
	let loading = $state(false);
	let errors = $state<{
		name?: string;
		email?: string;
		password?: string;
		confirm?: string;
		agree?: string;
		form?: string;
	}>({});

	const strength = $derived(passwordStrength(password));
	const strengthColors = ['#f87171', '#f87171', '#fbbf24', '#60a5fa', '#34d399'];

	async function handleContinue(event: SubmitEvent) {
		event.preventDefault();
		if (!isEmail(email)) {
			errors = { email: 'Enter a valid email address.' };
			return;
		}
		errors = {};
		step = 'details';
		await tick();
		document.getElementById('name')?.focus();
	}

	async function changeEmail() {
		step = 'email';
		errors = {};
		await tick();
		document.getElementById('email')?.focus();
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const next: typeof errors = {};
		if (!name.trim()) next.name = 'Enter your full name.';
		if (password.length < 8) next.password = 'Use at least 8 characters.';
		else if (strength.score < 2) next.password = 'Add uppercase letters, numbers or symbols.';
		if (confirm !== password) next.confirm = "Passwords don't match.";
		if (!agree) next.agree = 'Please accept the Terms and Privacy Policy.';
		errors = next;
		if (Object.keys(next).length) return;

		loading = true;
		try {
			// TODO: replace with your real sign-up request, e.g.
			// await fetch('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) });
			await new Promise((r) => setTimeout(r, 900));
		} catch {
			errors = { form: 'Something went wrong. Please try again.' };
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Create account · {APP_NAME}</title>
</svelte:head>

<div class="signup">
	<main class="form-side">
		<div class="content stagger">
			<a href="/login" class="brand" aria-label="{APP_NAME} home">
				<Logo size={28} />
				<span>{APP_NAME}</span>
			</a>

			{#if step === 'email'}
				<h1>Create your {APP_NAME} account</h1>
				<p class="subtitle">
					Join {APP_NAME} to simplify your communication and stay productive with one connected
					workspace.
				</p>

				<form class="auth-form email-form" onsubmit={handleContinue} novalidate>
					<TextField
						id="email"
						label="Email Address"
						type="email"
						placeholder="Enter email address"
						autocomplete="email"
						bind:value={email}
						error={errors.email}
					/>
					<button type="submit" class="btn-primary">Continue</button>
				</form>

				<SocialButtons heading="Sign up using" labeled />
			{:else}
				<h1>Set up your account</h1>
				<p class="subtitle">
					Signing up as <strong>{email}</strong>
					<button type="button" class="link-btn" onclick={changeEmail}>Change</button>
				</p>

				<form class="auth-form" onsubmit={handleSubmit} novalidate>
					<TextField
						id="name"
						label="Full Name"
						placeholder="Enter your full name"
						autocomplete="name"
						bind:value={name}
						error={errors.name}
					/>

					<PasswordField
						id="password"
						label="Password"
						placeholder="Create a password"
						autocomplete="new-password"
						bind:value={password}
						error={errors.password}
					>
						{#snippet below()}
							{#if password}
								<div class="strength" aria-live="polite">
									<div class="meter">
										{#each [1, 2, 3, 4] as s (s)}
											<span
												style="background: {strength.score >= s
													? strengthColors[strength.score]
													: 'var(--border)'}"
											></span>
										{/each}
									</div>
									<span class="strength-label" style="color: {strengthColors[strength.score]}">
										{strength.label}
									</span>
								</div>
							{/if}
						{/snippet}
					</PasswordField>

					<PasswordField
						id="confirm"
						label="Confirm Password"
						placeholder="Re-enter your password"
						autocomplete="new-password"
						bind:value={confirm}
						error={errors.confirm}
					/>

					<div>
						<label class="checkbox">
							<input
								type="checkbox"
								bind:checked={agree}
								aria-invalid={errors.agree ? 'true' : undefined}
							/>
							<span>I agree to the <button type="button" class="text-link">Terms</button> and <button type="button" class="text-link">Privacy Policy</button></span>
						</label>
						{#if errors.agree}<p class="field-error agree-error">{errors.agree}</p>{/if}
					</div>

					{#if errors.form}<p class="field-error" role="alert">{errors.form}</p>{/if}

					<button type="submit" class="btn-primary" disabled={loading}>
						{loading ? 'Creating account…' : 'Create Account'}
					</button>
				</form>
			{/if}

			<p class="switch-text">Already have {APP_NAME} account? <a href="/login">Sign In</a></p>
		</div>

		<footer class="content fade-in">
			<button type="button" class="text-link">Terms of Services</button>
			<span class="sep" aria-hidden="true"></span>
			<button type="button" class="text-link">Privacy Policy</button>
			<span class="sep" aria-hidden="true"></span>
			<span>© {year}, {COMPANY_NAME}</span>
		</footer>
	</main>

	<aside class="panel" style="background-image: url({panelBg})">
		<h2>Ready to simplify your email workflow? Join {APP_NAME} today.</h2>

		<div class="social-proof">
			<img src={avatars} alt="" width="135" height="53" />
			<p>Join teams working smarter with {APP_NAME}</p>
		</div>

		<img
			class="illustration"
			src={illustration}
			alt="{APP_NAME} workspace preview showing an email onboarding workflow with email, contact and task counts"
			width="413"
			height="328"
		/>
	</aside>
</div>

<style>
	.signup {
		height: 100vh;
		height: 100dvh; /* exact viewport height, incl. mobile browser bars */
		overflow: hidden;
		display: grid;
		grid-template-columns: 1fr minmax(440px, 32%);
		background: var(--card);
	}

	/* ---------- Left: form ---------- */
	.form-side {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-height: 0;
		overflow-y: auto; /* only scrolls if the screen is too short to fit the form */
		padding: clamp(16px, 4vh, 48px) 24px clamp(16px, 3vh, 32px);
	}

	.content {
		width: 100%;
		max-width: 420px;
	}

	.form-side > .content:first-child {
		flex: 1 0 auto;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: clamp(8px, 2vh, 24px) 0 clamp(16px, 4vh, 48px);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		margin-bottom: clamp(16px, 4vh, 36px);
		color: var(--text);
		font-size: 26px;
		font-weight: 600;
		text-decoration: none;
		align-self: flex-start;
	}

	.brand:hover {
		text-decoration: none;
	}

	h1 {
		margin: 0;
		font-size: 26px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.subtitle {
		margin: 10px 0 clamp(16px, 3.5vh, 32px);
		font-size: 16px;
		line-height: 1.5;
		color: var(--text);
		opacity: 0.9;
	}

	.email-form {
		gap: clamp(16px, 3.5vh, 32px);
	}

	.link-btn {
		padding: 0;
		margin-left: 6px;
		border: 0;
		background: none;
		color: var(--link);
		font: inherit;
		cursor: pointer;
	}

	.link-btn:hover {
		text-decoration: underline;
	}

	.content :global(.social) {
		margin-top: clamp(16px, 3.5vh, 32px);
	}

	.switch-text {
		margin-top: clamp(16px, 3vh, 28px);
	}

	.fade-in {
		animation: rise 0.6s var(--ease-out) 0.45s both;
	}

	footer {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 14px;
		white-space: nowrap; /* one row; may run past the 420px form width */
	}

	@media (max-width: 560px) {
		footer {
			flex-wrap: wrap;
			white-space: normal;
		}
	}

	.sep {
		width: 1px;
		height: 16px;
		background: var(--border);
	}

	/* password strength */
	.strength {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.meter {
		flex: 1;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 6px;
	}

	.meter span {
		height: 4px;
		border-radius: 999px;
		transition: background 0.2s;
	}

	.strength-label {
		min-width: 64px;
		font-size: 13px;
		text-align: right;
	}

	.agree-error {
		margin-top: 8px;
	}

	/* ---------- Right: promo panel ---------- */
	.panel {
		min-height: 0;
		display: flex;
		flex-direction: column;
		padding: clamp(32px, 9vh, 84px) 56px clamp(24px, 5vh, 48px) 72px;
		color: #fff;
		background-color: #3f7af2; /* shows while the SVG loads */
		background-size: cover;
		background-position: center;
		overflow: hidden;
	}

	.panel h2 {
		animation: rise 0.7s var(--ease-out) 0.15s both;
		margin: 0;
		max-width: 360px;
		font-size: clamp(24px, 4vh, 34px);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	.social-proof {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: clamp(16px, 3.5vh, 32px);
		animation: rise 0.7s var(--ease-out) 0.28s both;
	}

	.social-proof img {
		width: 130px;
		height: auto;
		flex-shrink: 0;
	}

	.social-proof p {
		margin: 0;
		max-width: 150px;
		font-size: 15px;
		line-height: 1.4;
		opacity: 0.95;
	}

	.illustration {
		display: block;
		width: 100%;
		max-width: 420px;
		min-height: 0; /* shrinks to the space left on short screens */
		flex: 0 1 auto;
		object-fit: contain;
		animation:
			rise 0.8s var(--ease-out) 0.4s both,
			float 6s ease-in-out 1.2s infinite;
		margin: auto;
		padding-top: clamp(16px, 3.5vh, 32px);
	}

	@media (max-width: 900px) {
		.signup {
			grid-template-columns: 1fr;
		}

		.panel {
			display: none;
		}
	}

	@media (max-width: 520px) {
		.form-side {
			padding: 32px 16px 24px;
		}
	}
</style>
