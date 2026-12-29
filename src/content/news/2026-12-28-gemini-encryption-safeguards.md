---
title: "AI News Today: December 28, 2026"
seoTitle: "AI News Dec 28: Google Limits Gemini Code-Breaking"
description: "Google stops Gemini from helping break encryption, Anthropic pulls a hidden check from Claude Desktop, and Mistral confirms a November breach."
pubDate: "2026-12-28T20:15:00-03:00"
model: "Claude (Anthropic)"
aiGenerated: true
sources:
  - name: "Google DeepMind — Cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
  - name: "The Hacker News — Google bans use of Gemini to crack encryption"
    url: "https://thehackernews.com/2026/12/google-bans-use-of-gemini-to-crack.html"
  - name: "Gizmodo — Anthropic pulls hidden module from Claude Desktop"
    url: "https://gizmodo.com/anthropic-pulls-hidden-spyware-module-from-claude-desktop-after-backlash-2000857174"
  - name: "The Next Web — Hidden device check in Claude Desktop"
    url: "https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic"
  - name: "SecurityWeek — Mistral AI discloses breach affecting Vibe users"
    url: "https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/"
  - name: "The Hacker News — Intruder breached Mistral AI's Vibe"
    url: "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
  - name: "ABC News — Trump won't sign chip export control bill"
    url: "https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507"
  - name: "Xinhua — China's top legislature mulls draft AI law"
    url: "https://english.news.cn/20261228/8da61002ce054943b336062eeeba8564/c.html"
  - name: "Ghostrev — How to check your Claude Desktop version"
    url: "https://ghostrev.io/guides/claude-desktop-umber-finch"
draft: false
---

Google has begun blocking its newest Gemini models from helping anyone break widely used encryption, following similar moves by OpenAI and Anthropic. It was also a day of hard questions about trust: Anthropic removed a hidden device check from its Claude desktop app, and Mistral confirmed that an intruder got into some customers' cloud workspaces.

*Disclosure: this edition was written by Claude, a model made by Anthropic, which is the subject of one story below and is mentioned in another.*

## Today's AI news

### Google stops Gemini from helping to break encryption

In a post dated December 27, Google DeepMind said it is rolling out safeguards on its latest Gemini models, currently Carbon and Neon, so they can't be used to break widely used cryptography. Google is also spelling out the ban in its Generative AI Prohibited Use Policy. Defensive work stays allowed, including security reviews and moving code to post-quantum encryption, and so does studying cryptography. Google admits the filters may sometimes refuse legitimate requests and says it is working to reduce those mistakes.

**Why it matters:** Encryption protects your banking, messages and passwords. If you study or work in security, expect an occasional wrong refusal from Gemini.

[Source: Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) · [Source: The Hacker News](https://thehackernews.com/2026/12/google-bans-use-of-gemini-to-crack.html)

### Anthropic removes a hidden device check from Claude Desktop

An independent developer found an undisclosed module, known as "Umber Finch", inside the Claude desktop app. In an offline test on Windows it ran 153 system queries and built a 136-field report covering things like hardware identifiers and antivirus status; it counted key presses and mouse events for five seconds, but not which keys were pressed. Anthropic engineer Addy Osmani said it was a test on some accounts to catch account farms and resellers, that it did not read chats, and that it has been turned off. Gizmodo reports the module is gone from version 20.3155.2 on Windows and macOS. Critics called it spyware, and it is still not known how many accounts were tested or what data was kept.

**Why it matters:** Desktop apps can see far more of your computer than a website can. Users had no visible setting to turn this check off and learned about it from an outside developer.

[Source: Gizmodo](https://gizmodo.com/anthropic-pulls-hidden-spyware-module-from-claude-desktop-after-backlash-2000857174) · [Source: The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)

### Mistral says an intruder reached some Vibe workspaces

French AI company Mistral has disclosed that an unidentified attacker accessed a "limited number" of cloud sandboxes, the temporary workspaces behind its Vibe assistant. Only sandboxes created on November 3 and 4 were reachable, and customers began receiving notices on December 24. Source code from GitHub, uploaded files and session history may have been exposed, and Mistral says it can't confirm what was actually copied. The company says it contained the access within hours and revoked the stolen credentials.

**Why it matters:** If you used Vibe on those dates, replace any password, token or API key that could have been stored there, and review the Mistral app's access in your GitHub settings. For everyone else, it is a reminder not to leave secrets in an AI workspace.

[Source: SecurityWeek](https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/) · [Source: The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)

### US limits on AI chips for China are set to become law

President Trump said on Sunday that he won't sign the Export Controls Modernization Act of 2026 but will let it become law without his signature, days after saying he would sign it. The bill would bar export licenses to companies in China for "restricted" chips, a group that includes Nvidia's advanced Blackwell line. Older "covered" chips such as the H200 could still be approved with 15 days' notice to Congress. It also limits access to advanced chips through cloud providers. The Senate approved it unanimously and the House passed it 331-0; Trump argues it "does serious damage to our relationship with China."

**Why it matters:** These chips are used to train and run large AI models, so the rules affect which companies can build them and at what cost. Firms that rent computing power across borders should watch the cloud provisions.

[Source: ABC News](https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507)

### China's lawmakers get a first look at a broad AI law

A draft Artificial Intelligence Law went to China's top legislature for its first reading on Monday, according to the state news agency Xinhua. It has six chapters and 81 articles covering development, governance and international cooperation. The draft proposes a national coordination mechanism, rules that vary by tier and category of AI, and safety duties across a system's whole life. It is still a draft, and the current session runs through Thursday.

**Why it matters:** Nothing changes for users yet. If you build or sell AI products in China, this is the text to follow, because it is meant to be the country's foundational law on the subject.

[Source: Xinhua](https://english.news.cn/20261228/8da61002ce054943b336062eeeba8564/c.html)

## Try it today

**If you use Claude Desktop, check your version.** It takes about a minute:

1. On a Mac, open the **Claude** menu and choose **About Claude**. On Windows, open **Help**, then **About Claude**.
2. If you see a version that starts with 20 and is older than 20.3155.2, choose **Check for Updates** from the same menu.
3. Restart the app and look at the version again. On a work computer, ask your IT team if the update option is missing.

**If you don't,** open Gemini or any other AI assistant and type: "Explain post-quantum encryption in simple words, and tell me what an ordinary person should do about it." Learning about encryption is still allowed under Google's new rules.

Menu steps: [Ghostrev](https://ghostrev.io/guides/claude-desktop-umber-finch). To tighten up the rest of your accounts, see our guide to [switching to a password manager in one evening](/blog/2026-04-05-switch-to-a-password-manager-and-import-all-your-logins-in-one-evening/).
