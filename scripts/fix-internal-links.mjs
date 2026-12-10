/**
 * One-time migration: fixes all broken internal blog links and removes the
 * hand-written "## Internal Links" section at the end of each article.
 * Run once, then delete this script.
 */
import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CONTENT_DIR = join(__dirname, "../src/content/blog");

// Map: broken slug → real slug (without /blog/ prefix, without trailing slash)
const REPLACEMENTS = new Map([
  // Exact matches (slug without date prefix === real slug minus date)
  [
    "how-to-improve-basic-online-account-security-a-beginner-s-guide",
    "2026-03-21-how-to-improve-basic-online-account-security-a-beginner-s-guide",
  ],
  [
    "how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer",
    "2026-03-21-how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer",
  ],
  // Topic matches — home network
  ["speed-up-slow-home-network", "2026-03-20-how-to-improve-wi-fi-speed-without-upgrading-your-plan"],
  ["best-router-for-home-network-security", "2026-03-21-how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer"],
  ["secure-smart-home-devices", "2026-03-21-how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer"],
  ["network-isolation-smart-home-guide", "2026-03-21-how-to-set-up-a-guest-wi-fi-network-at-home-to-keep-your-devices-safer"],
  // Topic matches — Windows / PC cleanup
  ["free-up-disk-space-windows", "2026-03-20-how-to-remove-temporary-files-safely-on-windows-and-mac"],
  ["free-up-disk-space-windows-11", "2026-03-20-how-to-remove-temporary-files-safely-on-windows-and-mac"],
  ["clear-browser-cache-guide", "2026-03-20-how-to-remove-temporary-files-safely-on-windows-and-mac"],
  ["mac-performance-maintenance-tips", "2026-03-20-how-to-speed-up-a-slow-windows-laptop-10-proven-fixes"],
  ["hdd-vs-ssd-comparison", "2026-03-20-how-to-set-up-automatic-backups-for-personal-files-step-by-step-guide"],
  ["best-external-hard-drives-photo-backup", "2026-03-20-how-to-set-up-automatic-backups-for-personal-files-step-by-step-guide"],
  ["how-to-set-up-wireless-printer-at-home", "2026-03-20-how-to-fix-common-printer-connection-problems"],
  // Topic matches — security / account
  ["two-factor-authentication-explained", "2026-03-23-how-to-set-up-two-factor-authentication-backup-codes-before-you-get-locked-out"],
  ["hardware-security-key-explained", "2026-03-23-how-to-set-up-two-factor-authentication-backup-codes-before-you-get-locked-out"],
  ["recover-hacked-email-account", "2026-03-21-how-to-improve-basic-online-account-security-a-beginner-s-guide"],
  ["how-to-avoid-phishing-scams", "2026-03-21-how-to-improve-basic-online-account-security-a-beginner-s-guide"],
  ["best-free-antivirus-windows", "2026-03-21-how-to-improve-basic-online-account-security-a-beginner-s-guide"],
  // Topic matches — Google Calendar / productivity
  ["organize-google-calendar-productivity", "2026-03-21-how-to-use-google-calendar-to-organize-your-work-week-like-a-pro"],
  ["google-workspace-team-collaboration", "2026-03-21-how-to-use-google-calendar-to-organize-your-work-week-like-a-pro"],
  ["google-workspace-team-productivity", "2026-03-21-how-to-use-google-calendar-to-organize-your-work-week-like-a-pro"],
  ["best-project-management-tools-teams", "2026-03-21-how-to-use-google-calendar-to-organize-your-work-week-like-a-pro"],
  ["digital-morning-routine-productivity", "2026-03-20-save-time-every-day-with-practical-keyboard-shortcuts"],
  ["best-productivity-apps-remote-workers", "2026-03-20-save-time-every-day-with-practical-keyboard-shortcuts"],
  ["free-productivity-tools-remote-workers", "2026-03-20-save-time-every-day-with-practical-keyboard-shortcuts"],
  // Topic matches — bills / finance
  ["audit-and-cut-subscriptions", "2026-03-21-how-to-cut-your-monthly-subscriptions-without-losing-the-services-you-actually-use"],
  ["lower-monthly-utility-bills", "2026-03-21-how-to-cut-your-monthly-subscriptions-without-losing-the-services-you-actually-use"],
  ["how-to-build-a-monthly-budget", "2026-03-21-how-to-cut-your-monthly-subscriptions-without-losing-the-services-you-actually-use"],
  ["best-free-personal-finance-tools", "2026-03-21-how-to-cut-your-monthly-subscriptions-without-losing-the-services-you-actually-use"],
  ["how-to-negotiate-bills-and-save-money", "2026-03-22-how-to-call-your-isp-and-actually-get-a-lower-internet-bill-this-month"],
  ["budget-internet-plans-remote-workers", "2026-03-22-how-to-call-your-isp-and-actually-get-a-lower-internet-bill-this-month"],
  // Topic matches — Excel
  ["vlookup-xlookup-guide", "2026-03-22-how-to-fix-excel-formulas-returning-value-ref-and-name-errors"],
  ["excel-data-validation", "2026-03-22-how-to-fix-excel-formulas-returning-value-ref-and-name-errors"],
  ["excel-named-ranges-guide", "2026-03-22-how-to-fix-excel-formulas-returning-value-ref-and-name-errors"],
  // Topic matches — meetings
  ["how-to-write-effective-meeting-agenda", "2026-03-22-how-to-run-focused-online-meetings-that-actually-end-on-time"],
  ["async-first-communication-remote-teams", "2026-03-22-how-to-run-focused-online-meetings-that-actually-end-on-time"],
  // Topic matches — video calls / audio
  ["budget-webcam-lighting-video-calls", "2026-03-23-stop-sounding-hollow-on-video-calls-budget-mic-placement-and-room-fixes-under-30"],
  ["simple-soundproofing-home-office", "2026-03-23-stop-sounding-hollow-on-video-calls-budget-mic-placement-and-room-fixes-under-30"],
  // Topic matches — car / dash cam
  ["vehicle-cable-management", "2026-03-23-how-to-choose-a-dash-cam-and-hide-the-wiring-for-a-clean-factory-look"],
  ["interior-trim-removal-guide", "2026-03-23-how-to-choose-a-dash-cam-and-hide-the-wiring-for-a-clean-factory-look"],
  ["car-fuse-box-guide", "2026-03-23-how-to-choose-a-dash-cam-and-hide-the-wiring-for-a-clean-factory-look"],
  // Topic matches — clothing / closet
  ["natural-moth-prevention-wardrobe", "2026-03-24-how-to-store-seasonal-clothes-without-mold-or-musty-smells"],
  ["organize-small-closet", "2026-03-24-how-to-store-seasonal-clothes-without-mold-or-musty-smells"],
  ["deep-clean-bedroom-air-quality", "2026-03-24-how-to-store-seasonal-clothes-without-mold-or-musty-smells"],
  // Topic matches — shoe / footwear care
  ["remove-mildew-smell-shoes-clothing", "2026-03-24-how-to-dry-wet-shoes-and-boots-fast-without-heat-damage"],
  ["clean-condition-leather-boots", "2026-03-24-how-to-dry-wet-shoes-and-boots-fast-without-heat-damage"],
  ["best-waterproofing-sprays-footwear", "2026-03-24-how-to-dry-wet-shoes-and-boots-fast-without-heat-damage"],
  // Topic matches — toilet / plumbing
  ["common-toilet-problems-diagnosis", "2026-03-24-how-to-fix-a-running-toilet-with-a-faulty-flapper-in-30-minutes"],
  ["fix-leaky-faucet-diy", "2026-03-24-how-to-fix-a-running-toilet-with-a-faulty-flapper-in-30-minutes"],
  ["lower-water-bill-home-repairs", "2026-03-24-how-to-fix-a-running-toilet-with-a-faulty-flapper-in-30-minutes"],
  // Topic matches — photos / cloud storage
  ["organize-iphone-photos-library", "2026-03-25-how-to-merge-and-organize-cloud-photos-across-google-photos-icloud-and-onedrive-without-losing-originals"],
  ["free-up-google-photos-storage", "2026-03-25-how-to-merge-and-organize-cloud-photos-across-google-photos-icloud-and-onedrive-without-losing-originals"],
  // Topic matches — travel / luggage
  ["how-to-pack-carry-on-bag-efficiently", "2026-03-25-how-to-pack-lithium-batteries-and-electronics-in-carry-on-luggage-for-a-flight"],
  ["best-travel-accessories-for-gadgets", "2026-03-25-how-to-pack-lithium-batteries-and-electronics-in-carry-on-luggage-for-a-flight"],
  ["what-to-do-if-luggage-is-lost-or-delayed", "2026-03-25-how-to-pack-lithium-batteries-and-electronics-in-carry-on-luggage-for-a-flight"],
  // Topic matches — door / home maintenance
  ["fix-sticking-door", "2026-03-25-how-to-silence-a-squeaky-door-hinge-using-household-oils-without-drips-or-stains"],
  ["quick-home-maintenance-tasks", "2026-03-25-how-to-silence-a-squeaky-door-hinge-using-household-oils-without-drips-or-stains"],
  ["household-lubricants-guide", "2026-03-25-how-to-silence-a-squeaky-door-hinge-using-household-oils-without-drips-or-stains"],
  // Topic matches — home office / posture
  ["stay-focused-working-from-home", "2026-03-26-fix-laptop-posture-without-a-desk-setup-7-adjustments-that-actually-work"],
  ["stretches-for-work-from-home-breaks", "2026-03-26-fix-laptop-posture-without-a-desk-setup-7-adjustments-that-actually-work"],
  ["home-office-setup-guide", "2026-03-26-fix-laptop-posture-without-a-desk-setup-7-adjustments-that-actually-work"],
  ["home-office-setup-on-a-budget", "2026-03-26-fix-laptop-posture-without-a-desk-setup-7-adjustments-that-actually-work"],
  // Topic matches — expense tracking / bookkeeping
  ["expense-report-template-google-sheets", "2026-03-26-how-to-use-your-phone-camera-as-a-receipt-scanner-for-expense-tracking"],
  ["free-small-business-bookkeeping-tools", "2026-03-26-how-to-use-your-phone-camera-as-a-receipt-scanner-for-expense-tracking"],
  ["best-accounting-software-freelancers", "2026-03-26-how-to-use-your-phone-camera-as-a-receipt-scanner-for-expense-tracking"],
  // Topic matches — meal prep / budget food
  ["budget-pantry-essentials", "2026-03-26-5-day-dinner-meal-prep-under-40-for-busy-weeknights"],
  ["high-protein-budget-meals", "2026-03-26-5-day-dinner-meal-prep-under-40-for-busy-weeknights"],
  ["freezer-meal-prep-guide", "2026-03-26-5-day-dinner-meal-prep-under-40-for-busy-weeknights"],
  // Topic matches — energy / electricity
  ["energy-efficient-appliances-guide", "2026-03-20-how-to-hack-your-home-s-electricity-bill-smart-ways-to-reduce-household-energy-usage"],
  ["home-insulation-energy-savings", "2026-03-20-how-to-hack-your-home-s-electricity-bill-smart-ways-to-reduce-household-energy-usage"],
  ["smart-thermostat-buying-guide", "2026-03-20-how-to-hack-your-home-s-electricity-bill-smart-ways-to-reduce-household-energy-usage"],
  // No match — will be de-linked below
  // best-password-manager-guide, best-password-managers-guide
]);

const files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith(".md"));

let totalFixed = 0;
let totalDelinked = 0;
let totalSectionsRemoved = 0;

for (const file of files) {
  let content = await readFile(join(CONTENT_DIR, file), "utf-8");
  let changed = false;

  // Fix / de-link broken internal blog links
  content = content.replace(/\[([^\]]+)\]\((\/blog\/([^/)]+))\/?([^)]*)\)/g, (full, text, path, slug) => {
    // Skip links that already use real (dated) slugs
    const normalizedSlug = path.replace(/^\/blog\//, "").replace(/\/$/, "");
    if (/^\d{4}-\d{2}-\d{2}-/.test(normalizedSlug)) return full;

    if (REPLACEMENTS.has(normalizedSlug)) {
      const realSlug = REPLACEMENTS.get(normalizedSlug);
      totalFixed++;
      changed = true;
      return `[${text}](/blog/${realSlug}/)`;
    }
    // No mapping → de-link (keep anchor text, remove link)
    totalDelinked++;
    changed = true;
    return text;
  });

  // Remove the "## Internal Links" section (and everything after it until end of file
  // or next heading, since it is always at the bottom)
  const internalLinksRe = /\n---\n\n## Internal Links\n[\s\S]*$/;
  if (internalLinksRe.test(content)) {
    content = content.replace(internalLinksRe, "\n");
    totalSectionsRemoved++;
    changed = true;
  }

  if (changed) {
    await writeFile(join(CONTENT_DIR, file), content, "utf-8");
  }
}

console.log(`✓ Fixed ${totalFixed} broken links → real URLs`);
console.log(`✓ De-linked ${totalDelinked} links with no matching article`);
console.log(`✓ Removed ${totalSectionsRemoved} "## Internal Links" sections`);
