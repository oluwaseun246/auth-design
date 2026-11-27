<script lang="ts">
	import Icon from '@iconify/svelte';

	type Provider = 'google' | 'yahoo' | 'outlook' | 'zoho';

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
	const providers: { id: Provider; name: string; icon: string; color?: string; wide?: boolean }[] = [
		{ id: 'google', name: 'Google', icon: 'logos:google-icon' },
		{ id: 'yahoo', name: 'Yahoo', icon: 'simple-icons:yahoo', color: '#7d2eff' },
		{ id: 'outlook', name: 'Outlook', icon: 'vscode-icons:file-type-outlook' },
		{ id: 'zoho', name: 'Zoho', icon: 'logos:zoho', wide: true }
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
			<button
				type="button"
				class:wide={p.wide}
				aria-label={`Continue with ${p.name}`}
				title={`Continue with ${p.name}`}
				onclick={() => handleClick(p.id)}
			>
				<Icon icon={p.icon} color={p.color} width={p.wide ? 48 : 22} height={22} />
				{#if labeled}<span>{p.name}</span>{/if}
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
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		padding: 0;
		border: 0;
		border-radius: 10px;
		background: var(--surface);
		cursor: pointer;
		transition:
			background 0.2s var(--ease-out),
			transform 0.2s var(--ease-out);
	}

	button :global(svg) {
		transition: transform 0.25s var(--ease-out);
	}

	button:hover :global(svg) {
		transform: scale(1.1);
	}

	button:active {
		transform: scale(0.96);
	}

	button.wide {
		width: 80px;
	}

	.labeled {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}

	.labeled button,
	.labeled button.wide {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		width: auto;
		height: 46px;
		color: var(--text);
		font: inherit;
		font-size: 16px;
		font-weight: 500;
	}

	button:hover {
		background: var(--surface-hover);
		transform: translateY(-2px);
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}
</style>
