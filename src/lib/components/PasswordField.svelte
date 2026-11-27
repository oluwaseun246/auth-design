<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		label,
		id,
		value = $bindable(''),
		error,
		below,
		...rest
	}: {
		label: string;
		id: string;
		value?: string;
		error?: string;
		below?: Snippet;
	} & Omit<HTMLInputAttributes, 'value' | 'id' | 'type'> = $props();

	let visible = $state(false);
</script>

<div class="field">
	<label for={id}>{label}</label>
	<div class="input-wrap">
		<input
			{id}
			class="input has-icon"
			type={visible ? 'text' : 'password'}
			bind:value
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? `${id}-error` : undefined}
			{...rest}
		/>
		<button
			type="button"
			class="toggle"
			aria-label={visible ? 'Hide password' : 'Show password'}
			aria-pressed={visible}
			onclick={() => (visible = !visible)}
		>
			{#if visible}
				<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
					<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
					<circle cx="12" cy="12" r="3" />
				</svg>
			{:else}
				<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
					<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
					<circle cx="12" cy="12" r="3" />
					<path d="M4 20 20 4" stroke-linecap="round" />
				</svg>
			{/if}
		</button>
	</div>
	{@render below?.()}
	{#if error}<p class="field-error" id="{id}-error" transition:slide={{ duration: 200 }}>{error}</p>{/if}
</div>

<style>
	.toggle {
		position: absolute;
		top: 50%;
		right: 12px;
		transform: translateY(-50%);
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		padding: 0;
		border: 0;
		border-radius: 8px;
		background: transparent;
		color: var(--muted);
		cursor: pointer;
	}

	.toggle:hover {
		color: var(--text);
	}

	.toggle:focus-visible {
		outline: 2px solid var(--border-focus);
	}
</style>
