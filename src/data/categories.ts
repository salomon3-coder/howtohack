// Single source of truth for categories: frontmatter `category` must be one of these names.
export interface Category {
	slug: string;
	name: string;
	description: string;
	intro: string;
}

export const CATEGORIES = [
	{
		slug: "home-diy",
		name: "Home & DIY",
		description: "Practical home repair, maintenance, kitchen, garden and gear-care guides you can do yourself.",
		intro:
			"Small repairs and upkeep jobs that don't need a contractor: squeaky hinges, running toilets, garage door openers, under-cabinet lighting, workshop storage and more. Each guide lists the tools you need, the steps in order, and the point where it's safer to call a professional.",
	},
	{
		slug: "save-money-energy",
		name: "Save Money & Energy",
		description: "Guides to lower household bills, cut energy use and keep freelance finances in order.",
		intro:
			"Ways to spend less on the bills that repeat every month: electricity, internet, phone plans and subscriptions. You'll also find guides on reading efficiency labels, scheduling your thermostat, and tracking receipts and invoices if you work for yourself.",
	},
	{
		slug: "work-from-home",
		name: "Work From Home & Productivity",
		description: "Home office audio, ergonomics and everyday productivity tools for remote work.",
		intro:
			"Fixes for the problems that make a home office harder to work in: echo and hollow audio on calls, noise through the door, a desk that hurts your back. Plus practical setups for Gmail, Google Calendar, Excel and a file system you can actually find things in.",
	},
	{
		slug: "tech-fixes",
		name: "Tech Fixes",
		description: "Step-by-step fixes for computers, phones, printers, Wi-Fi and home tech projects.",
		intro:
			"Troubleshooting and setup guides for the devices you use every day: slow Windows laptops, Bluetooth pairing failures, clogged printers, weak Wi-Fi, Android phones and backups. This section also covers home tech projects like a Raspberry Pi weather station, and travelling with electronics.",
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
	CATEGORIES.find((c) => c.name === name) ?? CATEGORIES[3];

export const categoryPath = (name: string) => `/category/${categoryByName(name).slug}/`;
