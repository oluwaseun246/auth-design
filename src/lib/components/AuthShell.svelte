<script lang="ts">
	import type { Snippet } from 'svelte';
	import PromoPanel from './PromoPanel.svelte';

	let {
		title,
		subtitle,
		top,
		children
	}: { title: string; subtitle?: string; top?: Snippet; children: Snippet } = $props();
</script>

<section class="card">
	<div class="form-side">
		<div class="inner stagger">
			{@render top?.()}
			<h1>{title}</h1>
			{#if subtitle}<p class="subtitle">{subtitle}</p>{/if}
			{@render children()}
		</div>
	</div>
	<PromoPanel />
</section>

<style>
	.card {
		width: 100%;
		max-width: 900px;
		max-height: 100%; /* hugs its content, but never taller than the screen */
		display: grid;
		grid-template-columns: 54fr 46fr;
		background: var(--card);
		border-radius: 24px;
		overflow: hidden;
		animation: card-in 0.7s var(--ease-out) both;
	}

	@keyframes card-in {
		from {
			opacity: 0;
			transform: translateY(18px) scale(0.985);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.form-side {
		min-height: 0;
		overflow-y: auto; /* only scrolls if the screen is too short to fit the form */
		padding: clamp(20px, 4.5vh, 44px) 44px;
		display: flex;
		flex-direction: column;
	}

	.inner {
		margin-block: auto; /* centred when it fits, scrolls from the top when it doesn't */
	}

	h1 {
		margin: 0;
		font-size: 32px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.subtitle {
		margin: 8px 0 clamp(16px, 4vh, 36px);
		line-height: 1.5;
		font-size: 16px;
		color: var(--text);
		opacity: 0.9;
	}

	@media (max-width: 900px) {
		.card {
			grid-template-columns: 1fr;
			max-width: 520px;
		}
	}

	@media (max-width: 520px) {
		.form-side {
			padding: 24px 16px;
		}
	}
</style>
