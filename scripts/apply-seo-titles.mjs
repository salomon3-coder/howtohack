// Inserts `seoTitle` into frontmatter after `title:`. Edit the map, then run: node scripts/apply-seo-titles.mjs
import { readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const DIR = join(fileURLToPath(new URL(".", import.meta.url)), "../src/content/blog");

const SEO_TITLES = {
	"2026-03-25-how-to-merge-and-organize-cloud-photos-across-google-photos-icloud-and-onedrive-without-losing-originals": "Merge Google Photos, iCloud & OneDrive Without Losing Files",
	"2026-03-20-how-to-hack-your-home-s-electricity-bill-smart-ways-to-reduce-household-energy-usage": "Lower Your Electricity Bill: Smart Ways to Cut Energy Use",
	"2026-03-23-stop-sounding-hollow-on-video-calls-budget-mic-placement-and-room-fixes-under-30": "Fix Hollow Audio on Video Calls: Mic & Room Fixes Under $30",
	"2026-03-21-how-to-cut-your-monthly-subscriptions-without-losing-the-services-you-actually-use": "Cut Monthly Subscriptions Without Losing What You Use",
	"2026-03-25-how-to-silence-a-squeaky-door-hinge-using-household-oils-without-drips-or-stains": "Fix a Squeaky Door Hinge With Household Oil (No Drips)",
	"2026-03-25-how-to-pack-lithium-batteries-and-electronics-in-carry-on-luggage-for-a-flight": "Lithium Batteries in Carry-On Luggage: How to Pack Them",
	"2026-03-23-how-to-set-up-two-factor-authentication-backup-codes-before-you-get-locked-out": "2FA Backup Codes: Set Them Up Before You Get Locked Out",
	"2026-03-26-fix-laptop-posture-without-a-desk-setup-7-adjustments-that-actually-work": "Fix Laptop Posture Without a Desk: 7 Adjustments That Work",
	"2026-03-20-how-to-set-up-automatic-backups-for-personal-files-step-by-step-guide": "Automatic Backups for Personal Files: Step-by-Step Setup",
	"2026-03-26-how-to-use-your-phone-camera-as-a-receipt-scanner-for-expense-tracking": "Phone Receipt Scanner: Track Expenses With Your Camera",
	"2026-03-22-how-to-call-your-isp-and-actually-get-a-lower-internet-bill-this-month": "How to Negotiate a Lower Internet Bill With Your ISP",
	"2026-03-21-how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer": "Guest Wi-Fi Network at Home: How to Set It Up Safely",
	"2026-03-23-how-to-choose-a-dash-cam-and-hide-the-wiring-for-a-clean-factory-look": "Dash Cam Install: How to Choose One and Hide the Wiring",
	"2026-03-22-how-to-fix-excel-formulas-returning-value-ref-and-name-errors": "Fix Excel #VALUE!, #REF! and #NAME? Formula Errors",
	"2026-03-21-how-to-use-google-calendar-to-organize-your-work-week-like-a-pro": "Google Calendar: Organize Your Work Week Like a Pro",
	"2026-03-21-how-to-improve-basic-online-account-security-a-beginner-s-guide": "Online Account Security Basics: A Beginner's Guide",
	"2026-03-24-how-to-fix-a-running-toilet-with-a-faulty-flapper-in-30-minutes": "Fix a Running Toilet Flapper in 30 Minutes (DIY Guide)",
};

for (const [slug, seoTitle] of Object.entries(SEO_TITLES)) {
	if (seoTitle.length > 60) throw new Error(`seoTitle >60 chars for ${slug}`);
	const file = join(DIR, `${slug}.md`);
	let content = await readFile(file, "utf-8");
	if (/^seoTitle:/m.test(content)) continue;
	content = content.replace(/^(title: .*)$/m, `$1\nseoTitle: ${JSON.stringify(seoTitle)}`);
	await writeFile(file, content, "utf-8");
	console.log(`✓ ${seoTitle}`);
}
