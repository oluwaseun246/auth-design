<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		label,
		id,
		value = $bindable(''),
		error,
		...rest
	}: { label: string; id: string; value?: string; error?: string } & Omit<
		HTMLInputAttributes,
		'value' | 'id'
	> = $props();
</script>

<div class="field">
	<label for={id}>{label}</label>
	<input
		{id}
		class="input"
		bind:value
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={error ? `${id}-error` : undefined}
		{...rest}
	/>
	{#if error}<p class="field-error" id="{id}-error" transition:slide={{ duration: 200 }}>{error}</p>{/if}
</div>
