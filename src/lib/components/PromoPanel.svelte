<script lang="ts">
	import { onMount } from 'svelte';
	import bg from '#lib/assets/slider_bg.svg';
	import illus1 from '#lib/assets/slider_illus1.svg';
	import illus2 from '#lib/assets/slider_illus2.svg';
	import illus3 from '#lib/assets/slider_illus3.svg';

	// Edit the text for each slide here.
	const slides = [
		{
			image: illus1,
			title: 'Find anything in seconds',
			text: 'Smart Search brings every email, contact and file to your fingertips.'
		},
		{
			image: illus2,
			title: 'One connection, endless possibilities',
			text: 'Connect your accounts and manage your email workflow from a single workspace.'
		},
		{
			image: illus3,
			title: 'Create smarter, more personalized emails',
			text: 'Build personalized campaigns and reach your audience with smarter email tools.'
		}
	];

	const INTERVAL = 5000; // ms per slide

	let current = $state(0);
	let paused = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined;

	function start() {
		clearInterval(timer);
		timer = setInterval(() => {
			if (!paused) current = (current + 1) % slides.length;
		}, INTERVAL);
	}

	function goTo(i: number) {
		current = i;
		start(); // restart the timer so the chosen slide gets its full time
	}

	onMount(() => {
		start();
		return () => clearInterval(timer);
	});
</script>

<aside
	class="promo"
	style="background-image: url({bg})"
	aria-roledescription="carousel"
	aria-label="Product highlights"
	onmouseenter={() => (paused = true)}
	onmouseleave={() => (paused = false)}
>
	<div class="stage">
		{#each slides as slide, i (slide.title)}
			<img
				src={slide.image}
				alt=""
				class="illus"
				class:active={i === current}
				aria-hidden={i !== current}
				draggable="false"
			/>
		{/each}
	</div>

	<div class="copy" aria-live="polite">
		{#each slides as slide, i (slide.title)}
			<div class="text" class:active={i === current} aria-hidden={i !== current}>
				<h2>{slide.title}</h2>
				<p>{slide.text}</p>
			</div>
		{/each}
	</div>

	<div class="dots" role="tablist" aria-label="Choose highlight">
		{#each slides as slide, i (slide.title)}
			<button
				type="button"
				role="tab"
				class:active={i === current}
				aria-selected={i === current}
				aria-label={`Show highlight ${i + 1}: ${slide.title}`}
				onclick={() => goTo(i)}
			></button>
		{/each}
	</div>
</aside>

<style>
	.promo {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 0;
		padding: clamp(24px, 5vh, 48px) 36px;
		color: #fff;
		background-color: #3f7af2; /* shows while the SVG loads */
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
	}

	/* ---------- Illustrations (stacked, cross-fade) ---------- */
	.stage {
		position: relative;
		width: 100%;
		max-width: min(330px, 36vh); /* shrinks on short screens */
		aspect-ratio: 1.1 / 1;
		animation: float 6s ease-in-out 0.8s infinite;
		margin-bottom: clamp(16px, 4vh, 40px);
	}

	.illus {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		opacity: 0;
		transform: translateY(10px) scale(0.98);
		transition:
			opacity 0.7s ease,
			transform 0.7s ease;
		user-select: none;
		pointer-events: none;
	}

	.illus.active {
		opacity: 1;
		transform: none;
	}

	/* ---------- Text (stacked, cross-fade) ---------- */
	.copy {
		display: grid;
		width: 100%;
		max-width: 360px;
		text-align: center;
	}

	.text {
		grid-area: 1 / 1; /* all slides share one cell so height never jumps */
		opacity: 0;
		transform: translateY(8px);
		transition:
			opacity 0.5s ease,
			transform 0.5s ease;
	}

	.text.active {
		opacity: 1;
		transform: none;
		transition-delay: 0.15s;
	}

	h2 {
		margin: 0 0 12px;
		font-size: 28px;
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}

	p {
		margin: 0;
		font-size: 15px;
		line-height: 1.55;
		opacity: 0.92;
	}

	/* ---------- Dots ---------- */
	.dots {
		display: flex;
		gap: 6px;
		margin-top: clamp(16px, 4vh, 36px);
	}

	.dots button {
		width: 8px;
		height: 8px;
		padding: 0;
		border: 0;
		border-radius: 999px;
		background: rgb(255 255 255 / 0.6);
		cursor: pointer;
		transition:
			width 0.3s ease,
			background 0.3s ease;
	}

	.dots button.active {
		width: 28px;
		background: #fff;
	}

	.dots button:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.illus,
		.text {
			transition: opacity 0.2s linear;
			transform: none;
		}
	}

	@media (max-width: 900px) {
		.promo {
			display: none;
		}
	}
</style>
