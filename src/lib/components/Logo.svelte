<script lang="ts">
	let { size = 30 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
	<rect width="32" height="32" rx="8" fill="#4169f5" />
	<rect class="bar" x="8" y="11" width="3.2" height="11" rx="1.6" fill="#fff" />
	<rect class="bar" x="14.4" y="7" width="3.2" height="18" rx="1.6" fill="#fff" />
	<rect class="bar" x="20.8" y="10" width="3.2" height="9" rx="1.6" fill="#fff" />
</svg>

<style>
	.bar {
		transform-box: fill-box;
		transform-origin: center;
		animation: grow 0.9s var(--ease-out) both;
	}

	.bar:nth-of-type(3) {
		animation-delay: 0.08s;
	}

	.bar:nth-of-type(4) {
		animation-delay: 0.16s;
	}

	@keyframes grow {
		0% {
			transform: scaleY(0.2);
		}
		55% {
			transform: scaleY(1.12);
		}
		100% {
			transform: scaleY(1);
		}
	}
</style>
