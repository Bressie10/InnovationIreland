<script lang="ts">
	import type { Snippet } from 'svelte';

	/* Shared text-link typography. */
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
</svelte:element>

<style>
	.more-link {
		display: inline-flex;
		max-width: 100%;
		min-width: 0;
		align-items: center;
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

	.more-link[data-size='sm'] {
		font-size: 0.85rem;
	}

</style>
