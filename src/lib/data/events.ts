import { photos } from './photos';
import raw from './events.json';

/* The actual event content lives in events.json, not here, so it can be
   edited without touching TypeScript - by hand, or via `npm run add-event`.
   This file just adds the types on top. */

export type UpcomingEvent = {
	name: string;
	city: string;
	venue: string;
	audience: string;
	when: string;
	/** empty string means "no note" */
	dateNote: string;
	description: string;
	cta: string;
	href: string;
	/** optional downloadable extra, e.g. a sponsorship pack */
	pdf?: string;
	pdfLabel?: string;
};

export type PastEvent = {
	title: string;
	place: string;
	/** Omit until a photograph from this event is available. */
	photo?: keyof typeof photos;
	/** Focal point for cropping an event photo into its landscape frame. */
	photoPosition?: string;
	/** URL when published; null shows an inactive write-up link; omit to hide. */
	writeup?: string | null;
	tilt: number;
};

export type OngoingEvent = {
	name: string;
	city: string;
	venue: string;
	when: string;
	/** Read-only month display highlighting the event dates. */
	calendar?: { year: number; month: number; days: number[] };
	description: string;
	href?: string;
	cta?: string;
};

export const ongoingEvents: OngoingEvent[] = raw.ongoingEvents;

/* Upcoming entries remain available to the event editor. */
export const upcomingEvents: UpcomingEvent[] = raw.upcomingEvents;

/* Events we've actually run. When supplied, `photo` must match a key
   in src/lib/data/photos.ts. */
export const pastEvents: PastEvent[] = raw.pastEvents as PastEvent[];
