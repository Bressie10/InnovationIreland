<script lang="ts">
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import PhotoSlot from '../PhotoSlot.svelte';
	import MoreLink from '../MoreLink.svelte';
	import { ongoingEvents, pastEvents } from '$lib/data/events';
	import { photos } from '$lib/data/photos';

	let { variant = 'full' }: { variant?: 'preview' | 'full' } = $props();
	let active = $state<'ongoing' | 'past'>('ongoing');
	const tabs = [{ id: 'ongoing', label: 'Ongoing' }, { id: 'past', label: 'Past events' }] as const;
	const photographedEvents = pastEvents.filter((event) => event.photo);
	const otherPastEvents = pastEvents.filter((event) => !event.photo);

	$effect(() => {
		if (variant === 'full') active = page.url.hash === '#past' ? 'past' : 'ongoing';
	});

	function selectTab(tab: 'ongoing' | 'past') {
		active = tab;
		replaceState(`${page.url.pathname}${page.url.search}#${tab}`, page.state);
	}

	function switchTab(event: KeyboardEvent) {
		const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
		if (!keys.includes(event.key)) return;
		event.preventDefault();
		selectTab(event.key === 'Home' ? 'ongoing' : event.key === 'End' ? 'past' : active === 'ongoing' ? 'past' : 'ongoing');
		const tablist = (event.currentTarget as HTMLElement).closest('[role="tablist"]');
		tablist?.querySelector<HTMLButtonElement>(`#events-tab-${active}`)?.focus();
	}
</script>

{#snippet ongoing()}
	{#if ongoingEvents.length}
		<ul class="ongoing-list">
			{#each ongoingEvents as event (event.name)}
				<li>
					<div class="event-date">
						{#if event.dateImage}
							<img class="calendar-image" src={event.dateImage} alt={`${event.when}, circled together on the calendar`} width="1448" height="1086" />
						{:else}
							<span class="event-label">When</span>
							<p>{event.when}</p>
						{/if}
					</div>
					<div class="event-copy">
						<h3>{event.name}</h3>
						<p class="event-venue">{event.venue}, {event.city}</p>
						<p class="event-description">{event.description}</p>
						{#if event.href}<MoreLink href={event.href} size="sm" underline={false}>{event.cta ?? 'Find out more'}</MoreLink>{/if}
					</div>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-events">
			<p>No ongoing events listed.</p>
		</div>
	{/if}
{/snippet}

<section class="section events" id="events">
	<div class="shell">
		{#if variant === 'preview'}
			<div class="section-head">
				<h2>Events</h2>
			</div>
			<p class="preview-head">Ongoing</p>
			{@render ongoing()}
			<p class="link"><MoreLink href="/events" underline={false}>All events</MoreLink></p>
		{:else}
			<div class="event-tabs" role="tablist" aria-label="Events">
				{#each tabs as tab (tab.id)}
					<button
						type="button"
						role="tab"
						id={`events-tab-${tab.id}`}
						aria-controls={`events-panel-${tab.id}`}
						aria-selected={active === tab.id}
						tabindex={active === tab.id ? 0 : -1}
						onclick={() => selectTab(tab.id)}
						onkeydown={switchTab}
					>{tab.label}</button>
				{/each}
			</div>
			<div role="tabpanel" id="events-panel-ongoing" aria-labelledby="events-tab-ongoing" hidden={active !== 'ongoing'} tabindex="0">
				{@render ongoing()}
			</div>
			<div class="past" role="tabpanel" id="events-panel-past" aria-labelledby="events-tab-past" hidden={active !== 'past'} tabindex="0">
				<ul class="photo-row">
					{#each photographedEvents as ev (`${ev.title}-${ev.place}`)}
						{@const photo = ev.photo ? photos[ev.photo] : undefined}
						<li>
							{#if photo}<PhotoSlot
								src={photo?.src}
								alt={photo?.alt ?? ev.title}
								caption={photo?.caption}
								tilt={ev.tilt}
								ratio="4 / 3"
								position={ev.photoPosition ?? 'center'}
								tape={ev.tilt > 0 ? 'one' : 'none'}
							/>{/if}
							<div class="meta">
								<h3 class="ev-title">{ev.title}</h3>
								<span class="mono-label">{ev.place}</span>
							</div>
							{#if ev.writeup !== undefined}
								<div class="writeup">
									<MoreLink href={ev.writeup ?? undefined} size="sm" disabled={!ev.writeup} underline={false}>
										Read the full write-up
									</MoreLink>
								</div>
							{/if}
						</li>
					{/each}
				</ul>
				{#if otherPastEvents.length}
					<ul class="archive-notes">
						{#each otherPastEvents as event (`${event.title}-${event.place}`)}
							<li>
								<h3>{event.title}</h3>
								<p>{event.place}</p>
								{#if event.writeup}<MoreLink href={event.writeup} size="sm" underline={false}>Read the full write-up</MoreLink>{/if}
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/if}
	</div>
</section>

<style>
	.events { padding-top: clamp(1.75rem, 3vw, 2.5rem); }

	.event-tabs {
		display: flex;
		gap: clamp(1.5rem, 4vw, 3rem);
		border-bottom: 2px solid var(--rule);
		margin-bottom: clamp(2rem, 4vw, 3rem);
	}

	.event-tabs button {
		position: relative;
		padding: 0.85rem 0 1rem;
		border: 0;
		background: none;
		font-family: var(--display);
		font-weight: 800;
		font-size: clamp(1rem, 0.9rem + 0.4vw, 1.2rem);
		text-transform: uppercase;
		color: var(--navy);
		cursor: pointer;
	}

	.event-tabs button[aria-selected='true'] {
		color: var(--green-deep);
	}

	.event-tabs button[aria-selected='true']::after {
		content: '';
		position: absolute;
		bottom: -2px;
		left: 0;
		right: 0;
		height: 4px;
		background: var(--green);
	}

	.empty-events { padding-block: 1.5rem; }
	.empty-events p { margin: 0; }

	.preview-head {
		font-family: var(--mono);
		font-size: 0.875rem;
		color: var(--green-deep);
		margin-bottom: 1.5rem;
	}

	.link { margin-top: 1.5rem; }
	.ongoing-list { display: grid; gap: 2rem; }

	.ongoing-list > li {
		display: grid;
		grid-template-columns: 13.5rem minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--rule);
	}

	.event-label {
		font-family: var(--mono);
		font-size: 0.8rem;
		color: var(--green-deep);
	}

	.calendar-image { width: 13.5rem; max-width: 100%; height: auto; }

	.event-date p {
		font-family: var(--display);
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.3;
		margin: 0.5rem 0 0;
		max-width: 13ch;
	}

	.event-copy { max-width: 44rem; }
	.event-copy h3 {
		font-size: clamp(1.5rem, 1.2rem + 1vw, 2.25rem);
		line-height: 1.1;
		max-width: 30ch;
		text-wrap: initial;
	}

	.event-venue { font-size: 1rem; margin-block: 0.6rem 1rem; }
	.event-description { margin-bottom: 1.25rem; }

	.archive-notes {
		margin-top: 2.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--rule);
	}

	.archive-notes h3 { font-size: 1.1rem; line-height: 1.3; }
	.archive-notes p { font-size: 0.875rem; margin-top: 0.4rem; }

	.photo-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.2rem, 2.8vw, 2.4rem);
		align-items: start;
	}

	.photo-row li:nth-child(even) {
		margin-top: 1.6rem;
	}

	.meta {
		margin: 0.85rem 0 0;
		display: grid;
		gap: 0.2rem;
	}

	.writeup {
		margin-top: 0.4rem;
	}

	.ev-title {
		font-family: var(--display);
		font-weight: 800;
		text-transform: uppercase;
		font-size: 1rem;
		letter-spacing: 0.01em;
	}

	.meta .mono-label {
		font-size: 0.8rem;
		letter-spacing: 0.04em;
		color: var(--navy-soft);
	}

	@media (max-width: 900px) {
		.photo-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	}

	@media (max-width: 700px) {
		.ongoing-list > li { grid-template-columns: 1fr; gap: 1rem; }
		.event-date { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.75rem; }
		.event-date p { max-width: none; margin: 0; font-size: 1rem; }
	}

	@media (max-width: 520px) {
		.photo-row { grid-template-columns: 1fr; gap: 2.2rem; }
		.photo-row li:nth-child(even) { margin-top: 0; }
	}
</style>
