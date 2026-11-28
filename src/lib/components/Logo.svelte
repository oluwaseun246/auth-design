<script lang="ts">
	/** Height in px; width follows the mark's proportions. */
	let { size = 20 }: { size?: number } = $props();

	// Tight box around the mark so it has no padding of its own.
	const VB = { x: 5.3, y: 12.8, w: 53.4, h: 41 };
</script>

<!-- Mailora mark (paths from src/lib/assets/mailora_logo.svg), standing on its own. -->
<svg
	width={(size * VB.w) / VB.h}
	height={size}
	viewBox="{VB.x} {VB.y} {VB.w} {VB.h}"
	overflow="visible"
	aria-hidden="true"
>
	<g style="fill: var(--primary)">
		<path
			class="stroke"
			d="M5.5,13.3h9.5v2.9c0,1.3,0,2.6.2,3.9.5,2.6,2.7,4.3,5.4,4.4,1.1,0,2.2,0,3.2.3,2.3.6,4,2.7,4,5.1v23.1c-1.8,0-3.6.2-5.4-.4-2.5-.9-4.1-3.1-4.1-5.8,0-5.3-.2-10.7,0-16,.2-4.3-2.4-7.2-6.9-6.9-2.7.2-4.8-1.4-5.6-3.8,0-.3-.2-.6-.2-.9v-5.9h-.1Z"
		/>
		<path
			class="stroke"
			d="M43.1,53.1c-1.6,0-3.2,0-4.7-.3-2.9-.6-4.7-3-4.7-6.1v-18c-.3-2.6-2.6-4.6-5.2-4.7-.9,0-1.9,0-2.8-.1-2.6-.4-4.6-2.7-4.6-5.4v-5.1h9.5v5.1c-.2,3.4,2.6,6.3,6,6,1.8-.1,3.5.1,4.9,1.4,1.2,1.1,1.9,2.4,1.9,4v23.2h-.3Z"
		/>
		<path
			class="stroke"
			d="M58.5,53.1c-1.7,0-3.3,0-4.9-.3-2.9-.6-4.7-3.1-4.7-6.2v-16.9c0-2.9-1.8-5.1-4.5-5.6-.8-.2-1.6,0-2.5-.1-3.3,0-5.8-2.4-5.8-5.8v-4.8h9.5v5.5c0,2.8,1.8,5.1,4.6,5.6.9.2,1.8,0,2.6,0,3.1,0,5.6,2.5,5.6,5.6v23h.1Z"
		/>
	</g>
</svg>

<style>
	/* The three strokes drop in left to right on load. */
	.stroke {
		animation: drop 0.8s var(--ease-out) both;
	}

	.stroke:nth-of-type(2) {
		animation-delay: 0.1s;
	}

	.stroke:nth-of-type(3) {
		animation-delay: 0.2s;
	}

	@keyframes drop {
		from {
			opacity: 0;
			translate: 0 -10px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}
</style>
