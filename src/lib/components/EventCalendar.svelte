<script lang="ts">
	let { year, month, days, label }: {
		year: number;
		month: number;
		days: number[];
		label: string;
	} = $props();

	const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
	const monthName = $derived(new Intl.DateTimeFormat('en-IE', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, 1))));
	const offset = $derived((new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7);
	const count = $derived(new Date(Date.UTC(year, month, 0)).getUTCDate());
	const cells = $derived(Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, index) => {
		const day = index - offset + 1;
		return day > 0 && day <= count ? day : null;
	}));
</script>

<div class="calendar" role="img" aria-label={`${monthName} ${year}. ${label}, highlighted on the calendar.`}>
	<div aria-hidden="true">
		<div class="heading"><span class="month">{monthName}</span><span class="year">{year}</span></div>
		<div class="weekdays">{#each weekdays as weekday}<span>{weekday}</span>{/each}</div>
		<div class="dates">
			{#each cells as day, index}
				<span class="day" class:marked={day !== null && days.includes(day)} style:grid-column={index % 7 + 1} style:grid-row={Math.floor(index / 7) + 1}>{day ?? ''}</span>
			{/each}
		</div>
	</div>
</div>

<style>
	.calendar { width: 13.5rem; max-width: 100%; color: var(--navy); }
	.heading { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; margin-bottom: 0.75rem; }
	.month { font-family: var(--display); font-size: 1.15rem; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; }
	.year { font-family: var(--mono); font-size: 0.8rem; color: var(--navy-soft); }
	.weekdays, .dates { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; }
	.weekdays { font-family: var(--mono); font-size: 0.7rem; color: var(--navy-soft); margin-bottom: 0.3rem; }
	.dates { grid-auto-rows: 1.8rem; }
	.day { display: grid; place-items: center; font-family: var(--body); font-size: 0.875rem; line-height: 1; }
	.marked { background: var(--green); color: var(--paper); font-weight: 700; }
</style>
