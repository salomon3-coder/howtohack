// Single source of truth for categories: frontmatter `category` must be one of these names.
export interface Category {
	slug: string;
	name: string;
	description: string;
	intro: string;
}

export const CATEGORIES = [
	{
		slug: "save-money-energy",
		name: "Save Money & Energy",
		description: "Guides to dispute wrong charges, track expenses and keep more of what you earn.",
		intro:
			"Ways to stop paying for things you shouldn't: decode and dispute a confusing phone bill, and scan and track receipts with the phone you already own.",
	},
	{
		slug: "work-from-home",
		name: "Work From Home & Productivity",
		description: "Clear call audio, focused meetings and everyday productivity tools for remote work.",
		intro:
			"Fixes for the problems that slow down a remote workday: unclear audio on calls, meetings that run over, and formulas that break. Plus practical setups for Gmail, Google Calendar, keyboard shortcuts and a file system you can actually find things in.",
	},
	{
		slug: "tech-fixes",
		name: "Tech Fixes",
		description: "Step-by-step fixes for computers, phones, printers, Wi-Fi and home tech projects.",
		intro:
			"Troubleshooting and setup guides for the devices you use every day: slow Windows laptops, Bluetooth pairing failures, offline printers, weak Wi-Fi, Android phones and backups. This section also covers home tech projects like a Raspberry Pi weather station.",
	},
	{
		slug: "online-security",
		name: "Online Security",
		description: "Beginner-friendly guides to protect your accounts, passwords and home network.",
		intro:
			"Plain-language guides to keep your accounts safe without becoming a security expert: moving to a password manager, setting up two-factor authentication and backup codes, spotting phishing emails, and separating guest devices on your home Wi-Fi.",
	},
] as const satisfies readonly Category[];

export type CategoryName = (typeof CATEGORIES)[number]["name"];
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name) as [CategoryName, ...CategoryName[]];

export const categoryByName = (name: string): Category =>
	CATEGORIES.find((c) => c.name === name) ?? CATEGORIES.find((c) => c.slug === "tech-fixes")!;

export const categoryPath = (name: string) => `/category/${categoryByName(name).slug}/`;
