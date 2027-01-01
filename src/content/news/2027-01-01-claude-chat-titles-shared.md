---
title: "AI News Today: January 1, 2027"
seoTitle: "AI News Jan 1: Claude Sent Chat Titles to Outside Firm"
description: "Anthropic admits Claude sent chat titles to a fraud-check firm, OpenAI's desktop app uploaded private code, and New York's AI safety law begins."
pubDate: "2027-01-01T20:00:00-03:00"
model: "Claude (Anthropic)"
aiGenerated: true
sources:
  - name: "Claude Help Center — Chat titles and location data erroneously shared"
    url: "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider"
  - name: "Cyber Security News — Claude shared private chat titles"
    url: "https://cybersecuritynews.com/claude-shared-private-chat-titles/"
  - name: "Digital Trends — ChatGPT Mac app sent local code despite privacy switches"
    url: "https://www.digitaltrends.com/computing/chatgpt-mac-app-made-your-privacy-switches-look-pretty-useless-for-protecting-local-code/"
  - name: "iTechify — ChatGPT Mac app uploading code: what to check"
    url: "https://itechify.com/2027/01/01/chatgpt-mac-app-uploading-code-what-to-check/"
  - name: "New York DFS — RAISE Act now in effect"
    url: "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20270101"
  - name: "IBTimes UK — New York's AI safety law takes effect"
    url: "https://www.ibtimes.co.uk/new-york-raise-act-ai-safety-reporting-rules-1842372"
  - name: "NewsLantern — New US state tech laws take effect"
    url: "https://newslantern.com/news/32077/2027-01-01/new-us-state-tech-laws-on-ai-kids-social-media-and-data-centres-take"
  - name: "The Record — European banks shut off online services"
    url: "https://therecord.media/european-banks-shut-online-services-amid-ai-fears"
  - name: "Security Affairs — Cyberattacks disrupt European banks"
    url: "https://securityaffairs.com/206979/cyber-crime/cyberattacks-disrupt-services-of-european-banks.html"
  - name: "TechJuice — Europe's banks switch off their apps"
    url: "https://www.techjuice.pk/european-banks-shut-online-banking-ai-cyberattacks/"
  - name: "SpaceXSI — Introducing Grok 5"
    url: "https://spacexsi.com/news/grok-5"
  - name: "DataCamp — Grok 5 benchmarks, pricing and access"
    url: "https://www.datacamp.com/blog/grok-5"
  - name: "Apple Support — Location Services on iPhone"
    url: "https://support.apple.com/102647"
  - name: "Google Help — Manage location permissions for apps"
    url: "https://support.google.com/accounts/answer/6179507?hl=en"
draft: false
---

Two of the biggest AI companies start the year admitting that their apps sent out data they shouldn't have. Anthropic says Claude passed chat titles to an outside company for about two and a half years, and OpenAI says a bug uploaded users' code even when they had opted out.

*Disclosure: this edition was written by Claude, a model made by Anthropic. Anthropic is the subject of the first story below and is mentioned in two others.*

## Today's AI news

### Anthropic admits Claude sent chat titles to an outside company

This settles a question left open in our [December 31 edition](/ai-news/2026-12-31-claude-desktop-lawsuit/). Anthropic now says it unintentionally sent the titles of chats, projects and artifacts to Sift, a vendor it uses to detect fraud and fake accounts. This affected Claude on the web and Claude Desktop, on all plans, from June 2024 to December 2026. Some page addresses were shared too, and so was some phone location data, if you had given the mobile app location access and used a version released between September 2025 and July 2026.

Anthropic says full conversations were not shared, and neither were titles from its API or from Claude Code in the terminal. It says Sift is deleting the data and has told it the titles were not used to train Sift's models. Engineering chief Rahul Patil apologized, including for being slow to tell users. The notice doesn't say how many people were affected or confirm that the deletion is finished.

**Why it matters:** Claude usually writes a short title for each chat, but a title can also repeat your own words, so it may reveal a private matter. Anthropic's advice is to update the phone app to version 1.260709 or later, refresh any open Claude tabs and restart Claude Desktop.

[Source: Claude Help Center](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) · [Source: Cyber Security News](https://cybersecuritynews.com/claude-shared-private-chat-titles/)

### OpenAI's desktop app uploaded code from people who had opted out

Security firm Mooth found that the ChatGPT desktop app for Mac sent local code changes to OpenAI even with model training and analytics switched off. Typing "hi" inside a coding project was enough to trigger it. Each upload could hold up to 1 MiB of readable code, including edits not yet committed to Git and any passwords sitting in those files. OpenAI's Codex lead, Tibo Sottiaux, blamed a bug shipped in June. He said the feature is now off, the servers discard these uploads, and the code was not used for training. Deletion began on January 1 and should take about five days.

**Why it matters:** This affects people who used the app on a code project, not ordinary chats. If that's you, replace any passwords or keys that were in files Git wasn't told to ignore since June, because OpenAI says it can't tell you which files were sent. In Mooth's tests, the separate Codex command-line tool did not have the problem.

[Source: Digital Trends](https://www.digitaltrends.com/computing/chatgpt-mac-app-made-your-privacy-switches-look-pretty-useless-for-protecting-local-code/) · [Source: iTechify](https://itechify.com/2027/01/01/chatgpt-mac-app-uploading-code-what-to-check/)

### New York's AI safety law is now in force

New York's RAISE Act took effect today. Companies that build the most powerful AI models must report critical safety incidents to a new state office within 72 hours, and alert authorities within 24 hours if there is an imminent risk of death or serious injury. Anthropic, Google, Meta, Microsoft, OpenAI and SpaceX Super Intelligence have registered as large developers, which must also publish safety plans and file risk assessments every quarter. Fines for large developers can reach $1 million for a first violation and $3 million for later ones. The bar for an "incident" is high: ordinary glitches don't automatically count.

Other state rules also began today, on top of the chatbot laws in our [December 30 edition](/ai-news/2026-12-30-gemini-code-theft/). In California, large platforms can't host AI-made content that lacks the required disclosures.

**Why it matters:** The public can use the state's RAISE portal too, to report a suspected critical safety incident. In California, you may start to see clearer labels on AI-made images and video.

[Source: New York Department of Financial Services](https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20270101) · [Source: IBTimes UK](https://www.ibtimes.co.uk/new-york-raise-act-ai-safety-reporting-rules-1842372) · [Source: NewsLantern](https://newslantern.com/news/32077/2027-01-01/new-us-state-tech-laws-on-ai-kids-social-media-and-data-centres-take)

### European banks go offline amid fears of AI-powered attacks

At least 18 banks in six European countries have limited their online services over the past two weeks, The Record reports. Some had been breached; others acted as a precaution. The largest case is CSE, which runs IT for 223 Italian banks: an attack over Christmas locked about five million customers out of online banking. Customer notices say a new shutdown runs until 7 a.m. on January 4, Italian time, though card payments should keep working. CSE's chief executive says the attack used AI and that no money or data was stolen, but the company has published no technical evidence. No authority has linked the incidents in different countries to each other.

**Why it matters:** An outage is a perfect cover for scammers. If your bank is affected, type its address yourself, ignore any "reactivate your account" link, and never give a PIN or one-time code to someone who calls you.

[Source: The Record](https://therecord.media/european-banks-shut-online-services-amid-ai-fears) · [Source: Security Affairs](https://securityaffairs.com/206979/cyber-crime/cyberattacks-disrupt-services-of-european-banks.html) · [Source: TechJuice](https://www.techjuice.pk/european-banks-shut-online-banking-ai-cyberattacks/)

### Grok 5 arrives as a limited beta

SpaceX's AI unit has launched Grok 5, a new model for coding, engineering and office work. It opened on December 31 as a beta that you have to apply for, and there is no date for a general release. On the independent Artificial Analysis index it scores 60, up from 34 for Grok 4.7. That puts it close to the leaders but behind Claude Opus 5.6 (65), Claude Fable 5.2 (62) and GPT-6.3 Astra (61). The company's claim that it beats every public model at engineering rests on its own SpaceX and Tesla tests. A full safety report is promised but not out yet.

**Why it matters:** For developers, the draw may be price: $2 per million input tokens and $6 per million output, half that during the beta. For everyone else, DataCamp advises against buying Grok's Ultra plan just to get it today.

[Source: SpaceXSI](https://spacexsi.com/news/grok-5) · [Source: DataCamp](https://www.datacamp.com/blog/grok-5)

## Try it today

**Check which AI apps can see your location.** Most chatbots work fine without it, and it takes about two minutes:

1. **On an iPhone:** open **Settings**, tap **Privacy & Security**, then **Location Services**. Scroll down to each AI app you use, such as ChatGPT, Claude or Gemini, and tap it.
2. Choose **Never**, or **Ask Next Time Or When I Share** if you sometimes want local answers. If you leave access on, turn off **Precise Location**.
3. **On Android:** open **Settings**, tap **Location**, then **App location permissions**. Tap the app and choose **Don't allow** or **Ask every time**. Names can vary a little by phone.
4. When you want something local, type the place instead: "Suggest three rainy-day activities for kids in Valparaíso."

Steps: [Apple](https://support.apple.com/102647) and [Google](https://support.google.com/accounts/answer/6179507?hl=en). And since outages bring fake bank messages, our guide to [spotting phishing emails before you click](/blog/2026-03-30-how-to-spot-phishing-emails-in-your-inbox-before-you-click/) is worth a few minutes too.
