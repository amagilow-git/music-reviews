// Global site constants for 55 Going on 15 music review blog.

export const SITE_TITLE = '55 Going on 15';
export const SITE_DESCRIPTION =
	'Personal musings on impactful music, forays into history, nerdy collector nonsense and deep listening across all music genres.';
export const DEFAULT_AUTHOR = 'Andrew Magilow';

export const SECTIONS = [
	{
		slug: 'dating-records',
		label: "Ever Fallen in Love (With a Record You Shouldn't've)",
		description:
			'Music that played important parts in my life—recollections, where I was, and what was going on at the time.',
	},
	{
		slug: 'revisit-or-missed-it',
		label: 'Law of Ruins',
		description:
			"Records I haven't listened to in a while, and classics or oddities I never got around to when they first came out.",
	},
	{
		slug: 'music-history-musings',
		label: 'The Creator Has a Master Plan',
		description:
			'Musings on specific genres, labels, artists, and what was going on in the world at the time of release.',
	},
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];

export function getSection(slug?: string) {
	return SECTIONS.find((section) => section.slug === slug);
}
