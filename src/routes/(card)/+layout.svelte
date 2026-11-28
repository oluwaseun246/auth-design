<script lang="ts">
	import { APP_NAME, COMPANY_NAME } from '#lib/brand.js';
	import Logo from '#lib/components/Logo.svelte';

	let { children } = $props();
	const year = new Date().getFullYear();
</script>

<div class="page">
	<header>
		<a href="/login" class="brand" aria-label="{APP_NAME} home">
			<Logo />
			<span>{APP_NAME}</span>
		</a>
		<button type="button" class="text-link support">
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
				<circle cx="12" cy="12" r="9.5" />
				<path d="M12 11v6M12 7.5v.5" stroke-linecap="round" />
			</svg>
			Support
		</button>
	</header>

	<main>
		{@render children()}
	</main>

	<footer>
		<button type="button" class="text-link">Terms of Services</button>
		<span class="sep" aria-hidden="true"></span>
		<button type="button" class="text-link">Privacy Policy</button>
		<span class="sep" aria-hidden="true"></span>
		<span>© {year}, {COMPANY_NAME}</span>
	</footer>
</div>

<style>
	.page {
		height: 100vh;
		height: 100dvh; /* exact viewport height, incl. mobile browser bars */
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-shrink: 0;
		padding: clamp(12px, 3vh, 24px) 40px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		color: var(--text);
		font-size: 22px;
		font-weight: 600;
		text-decoration: none;
	}

	.support {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--text);
		font-size: 15px;
	}

	main {
		flex: 1;
		min-height: 0; /* let the card shrink to the space left */
		display: flex;
		align-items: center;
		justify-content: center;
		padding: clamp(4px, 1.5vh, 24px) 24px;
	}

	footer {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 12px;
		flex-shrink: 0;
		padding: clamp(10px, 3vh, 32px) 24px clamp(12px, 3.5vh, 40px);
		font-size: 14px;
	}

	.sep {
		width: 1px;
		height: 16px;
		background: var(--border);
	}

	@media (max-width: 600px) {
		header {
			padding: 12px 16px;
		}

		main {
			padding: 0 16px;
		}
	}
</style>
