<script lang="ts">
	import type { Snippet } from 'svelte';
	import RoughArrow from './art/RoughArrow.svelte';

	/* "Read our story ->" - a text link, not a button. The arrow nudges on hover. */
	let {
		href,
		color = 'var(--green-deep)',
		external = false,
		size = 'md',
		disabled = false,
		underline = true,
		children
	}: { href?: string; color?: string; external?: boolean; size?: 'sm' | 'md'; disabled?: boolean; underline?: boolean; children: Snippet } = $props();
</script>

<svelte:element
	this={disabled ? 'span' : 'a'}
	class="more-link"
	data-size={size}
	data-underline={underline}
	href={disabled ? undefined : href}
	role={disabled ? 'link' : undefined}
	aria-disabled={disabled || undefined}
	style:--ink={color}
	target={external ? '_blank' : undefined}
	rel={external ? 'noreferrer' : undefined}
>
	<span class="label">{@render children()}</span>
	<span class="arrow"><RoughArrow dir="right" size={size === 'sm' ? '1.5rem' : '2.1rem'} thickness={2.6} {color} /></span>
</svelte:element>

<style>
	.more-link {
		display: inline-flex;
		max-width: 100%;
		min-width: 0;
		align-items: center;
		gap: 0.55rem;
		font-family: var(--display);
		font-weight: 800;
		text-transform: uppercase;
		font-size: clamp(0.85rem, 0.8rem + 0.25vw, 1rem);
		letter-spacing: 0.03em;
		color: var(--ink);
		text-decoration: none;
		border-bottom: 2.5px solid currentColor;
		padding-bottom: 0.15rem;
	}

	.label { min-width: 0; }

	.more-link[data-underline='false'] {
		border-bottom: 0;
		padding-bottom: 0;
	}

	.arrow {
		display: block;
		flex-shrink: 0;
		transition: transform 0.2s ease;
	}

	.more-link[data-size='sm'] {
		font-size: 0.85rem;
	}

	.more-link:hover .arrow,
	.more-link:focus-visible .arrow {
		transform: translateX(4px);
	}
</style>
