<script lang="ts">
	import Icon from '@iconify/svelte';

	type Provider = 'google' | 'microsoft' | 'apple' | 'yahoo';

	let {
		heading = 'Sign in using',
		labeled = false,
		onselect
	}: {
		heading?: string;
		/** Show provider names in a 2-column grid instead of icon-only tiles. */
		labeled?: boolean;
		onselect?: (provider: Provider) => void;
	} = $props();

	// Official brand icons are loaded from Iconify (https://icon-sets.iconify.design).
	const providers: { id: Provider; name: string; icon: string; color?: string }[] = [
		{ id: 'google', name: 'Google', icon: 'logos:google-icon' },
		// One Microsoft sign-in covers Outlook.com/Hotmail and work Microsoft 365 accounts.
		{ id: 'microsoft', name: 'Microsoft', icon: 'logos:microsoft-icon' },
		// Apple's logo is white here so it shows on the dark buttons.
		{ id: 'apple', name: 'Apple', icon: 'simple-icons:apple', color: '#ffffff' },
		{ id: 'yahoo', name: 'Yahoo', icon: 'simple-icons:yahoo', color: '#7d2eff' }
	];

	function handleClick(provider: Provider) {
		if (onselect) onselect(provider);
		// TODO: redirect to your OAuth endpoint, e.g. window.location.href = `/auth/${provider}`;
	}
</script>

<div class="social">
	<h2>{heading}</h2>
	<div class="buttons" class:labeled>
		{#each providers as p (p.id)}
			<button type="button" aria-label={`Continue with ${p.name}`} onclick={() => handleClick(p.id)}>
				<Icon icon={p.icon} color={p.color} width={22} height={22} />
				<span class="name">{p.name}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	.social {
		margin-top: clamp(20px, 5vh, 44px);
	}

	h2 {
		margin: 0 0 16px;
		font-size: 18px;
		font-weight: 500;
	}

	.buttons {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}

	button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 52px;
		padding: 0 15px; /* 15 + 22px icon + 15 = a 52px square when collapsed */
		border: 0;
		border-radius: 10px;
		background: var(--surface);
		color: var(--text);
		font: inherit;
		font-size: 15px;
		font-weight: 500;
		cursor: pointer;
		transition:
			background 0.2s var(--ease-out),
			transform 0.2s var(--ease-out);
	}

	button :global(svg) {
		flex-shrink: 0;
		transition: transform 0.3s var(--ease-out);
	}

	/* Icon-only tiles: the name slides out and the tile stretches on hover/focus. */
	.name {
		max-width: 0;
		margin-left: 0;
		overflow: hidden;
		white-space: nowrap;
		opacity: 0;
		transition:
			max-width 0.4s var(--ease-out),
			margin-left 0.4s var(--ease-out),
			opacity 0.25s ease;
	}

	button:hover .name,
	button:focus-visible .name {
		max-width: 110px;
		margin-left: 10px;
		opacity: 1;
		transition-delay: 0s, 0s, 0.08s; /* text fades in once there's room */
	}

	button:hover :global(svg) {
		transform: rotate(-8deg) scale(1.08);
	}

	button:hover {
		background: var(--surface-hover);
	}

	button:active {
		transform: scale(0.96);
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}

	/* Labeled grid (signup): names are always visible. */
	.labeled {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}

	.labeled button {
		height: 46px;
		font-size: 16px;
	}

	.labeled .name,
	.labeled button:hover .name {
		max-width: none;
		margin-left: 10px;
		opacity: 1;
	}

	.labeled button:hover {
		transform: translateY(-2px);
	}

	.labeled button:hover :global(svg) {
		transform: scale(1.1);
	}
</style>
