<script lang="ts">
	import Events from '$lib/components/sections/Events.svelte';
	import Press from '$lib/components/sections/Press.svelte';
	import Join from '$lib/components/sections/Join.svelte';
</script>

<svelte:head>
	<title>Events - Innovation Ireland</title>
	<meta
		name="description"
		content="Hackathons, workshops and build days that put every young builder in Ireland in the same room."
	/>
</svelte:head>

<header class="events-head shell">
	<h1>Events</h1>
	<p>Hackathons, workshops and build days across Ireland.</p>
</header>

<Events />
<Press />
<Join />

<style>
	:global(body:has(#main .events-head) a:not(.btn)),
	:global(body:has(#main .events-head) a:not(.btn):is(:hover, :focus-visible)) {
		text-decoration: none;
		border-bottom: 0;
	}

	:global(body:has(#main .events-head) .footer .bottom) { border-top: 0; }

	.events-head { padding-top: clamp(2rem, 4vw, 3.5rem); }
	h1 { font-size: clamp(3rem, 2rem + 4vw, 5rem); }
	p { margin: 1rem 0 0; font-size: var(--step-1); }
</style>
