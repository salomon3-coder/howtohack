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
	"2026-03-25-how-to-silence-a-squeaky-door-hinge-using-household-oils-without-drips-or-stains": "Squeaky Door Hinge: Fix It With Olive Oil (No Drips)",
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
	"2026-03-27-how-to-back-up-and-transfer-contacts-from-an-old-android-phone-before-switching-devices": "Transfer Android Contacts Before Switching Phones",
	"2026-03-27-how-to-decode-and-dispute-a-confusing-cell-phone-bill-charge-without-waiting-on-hold": "Dispute a Cell Phone Bill Charge Without Waiting on Hold",
	"2026-03-27-how-to-wipe-and-rebuild-your-smart-thermostat-weekly-schedule-to-cut-energy-bills": "Smart Thermostat Schedule: Rebuild It to Cut Energy Bills",
	"2026-03-28-how-to-clean-and-recalibrate-a-clogged-inkjet-print-head-without-buying-a-new-cartridge": "Clean a Clogged Inkjet Print Head Without a New Cartridge",
	"2026-03-28-how-to-cut-android-mobile-data-usage-without-disabling-apps-you-actually-use": "Cut Android Mobile Data Usage Without Disabling Apps",
	"2026-03-28-how-to-soundproof-a-home-office-door-over-a-weekend-using-foam-weatherstripping-and-mass-loaded-vinyl-panels": "Soundproof a Home Office Door in a Weekend (Foam + MLV)",
	"2026-03-29-how-to-calibrate-your-home-oven-temperature-for-even-baking-results": "How to Calibrate Your Oven Temperature for Even Baking",
	"2026-03-29-how-to-pause-and-schedule-windows-updates-so-they-never-interrupt-your-workday": "Pause and Schedule Windows Updates Around Your Workday",
	"2026-03-29-stop-losing-files-a-folder-structure-system-that-actually-sticks": "Folder Structure System: Stop Losing Files for Good",
	"2026-03-30-how-to-clean-and-maintain-your-robot-vacuum-every-month-for-a-longer-lifespan": "Robot Vacuum Maintenance: Monthly Cleaning for Longer Life",
	"2026-03-30-how-to-deep-clean-a-mechanical-keyboard-without-damaging-the-switches": "Deep Clean a Mechanical Keyboard Without Damaging Switches",
	"2026-03-31-how-to-read-your-freelance-invoice-settings-in-paypal-and-wave-to-get-paid-faster": "PayPal and Wave Invoice Settings to Get Paid Faster",
	"2026-03-31-how-to-reseal-and-waterproof-hiking-boot-seams-before-a-wet-weather-trip": "Reseal and Waterproof Hiking Boot Seams Before a Wet Trip",
	"2026-03-31-how-to-reset-and-reprogram-a-garage-door-opener-after-moving-into-a-new-home": "Reset and Reprogram a Garage Door Opener After Moving",
	"2026-04-01-balcony-vegetable-container-garden-for-beginners-with-limited-space": "Balcony Vegetable Container Garden: A Beginner's Guide",
	"2026-04-01-international-travel-electronics-checklist-voltage-adapters-and-data-safety": "Travel Electronics Checklist: Voltage, Adapters, Data Safety",
	"2026-04-02-fix-bluetooth-pairing-failures-between-windows-11-and-android-devices": "Fix Bluetooth Pairing Between Windows 11 and Android",
	"2026-04-02-how-to-choose-and-install-led-strip-lights-under-kitchen-cabinets-without-an-electrician": "Install Under-Cabinet LED Strip Lights (No Electrician)",
	"2026-04-02-stop-echo-ruining-your-video-calls-diy-acoustic-fixes-for-a-home-office": "Fix Echo on Video Calls: DIY Home Office Acoustic Fixes",
	"2026-04-03-how-to-get-clear-audio-on-video-calls-using-a-20-lavalier-mic-and-free-software": "Clear Video Call Audio With a $20 Lavalier Mic",
	"2026-04-03-how-to-read-the-energyguide-label-to-pick-the-most-efficient-appliance": "How to Read the EnergyGuide Label to Pick Appliances",
	"2026-04-03-switch-to-bitwarden-tonight-export-import-and-delete-your-old-passwords-in-90-minutes": "Switch to Bitwarden: Export, Import and Delete Old Passwords",
	"2026-04-04-build-a-raspberry-pi-home-weather-station-and-log-sensor-data-to-a-spreadsheet": "Raspberry Pi Weather Station: Log Sensor Data to a Sheet",
	"2026-04-04-how-to-declutter-digital-files-and-find-any-document-in-seconds": "Declutter Digital Files and Find Any Document in Seconds",
	"2026-04-04-how-to-organize-a-small-workshop-pegboard-for-hand-tools-under-20-square-feet": "Small Workshop Pegboard: Organize Hand Tools in 20 Sq Ft",
	"2026-04-05-budget-soundbar-placement-guide-where-to-put-it-for-the-best-tv-audio": "Soundbar Placement: Where to Put It for the Best TV Audio",
	"2026-04-05-how-to-block-bedroom-light-and-noise-for-deeper-sleep-without-expensive-renovations": "Block Bedroom Light and Noise for Deeper Sleep",
	"2026-04-05-switch-to-a-password-manager-and-import-all-your-logins-in-one-evening": "How to Switch to a Password Manager (Import All Logins)",
};

for (const [slug, seoTitle] of Object.entries(SEO_TITLES)) {
	if (seoTitle.length > 60) throw new Error(`seoTitle >60 chars for ${slug}`);
	const file = join(DIR, `${slug}.md`);
	let content = await readFile(file, "utf-8").catch(() => null);
	if (content === null) continue; // article merged/removed
	if (/^seoTitle:/m.test(content)) continue;
	content = content.replace(/^(title: .*)$/m, `$1\nseoTitle: ${JSON.stringify(seoTitle)}`);
	await writeFile(file, content, "utf-8");
	console.log(`✓ ${seoTitle}`);
}
