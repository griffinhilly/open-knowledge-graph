---
id: understanding-urls-web-addresses
title: Understanding URLs and Web Addresses
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: web-browser-essentials
  type: hard
builds-toward:
- evaluating-source-credibility-online
- recognizing-online-scams-fraud
tags:
- url
- domain
- web-address
- http-https
stage: abstract-reasoning
status: validated
---

# Understanding URLs and Web Addresses

## Core Idea
A web address, or URL, tells your browser how to fetch a page and from where. “https” at the front means that nobody on the way can read along, not that the owner is honest. The domain name, the site’s name, stands before the first single slash, and its end shows the owner. The owner can choose all other words, so a known name in the wrong place proves nothing.

## How It's Best Learned
1. On paper, write three made-up addresses with names that end in .example.
2. Skip https:// and draw a line at the first single slash.
3. Underline the last two parts before the line. That is the owner.
4. Put a known name in front, then behind the slash. See that the owner stays the same.
5. On a site you know well, read the address bar as you move. What changes and what stays? Some browsers hide https or www until you click on the bar.
6. Learn that a few endings have two parts, such as .co.uk.

Work alone or with any partner.

Stuck? Cover everything after the first single slash with your thumb.

## Common Misconceptions
- “The padlock means that the site is honest.” It means a private connection, and cheats have it too.
- “A known name anywhere in the address is enough.” Only the last parts before the first single slash count.
- You think the name must be that of the company. Owners may choose any free name.
- “.org is only for good causes.” Nearly anybody can get it.
- “http and https are the same.” With http, others on the way can read and change what is sent.

## Questions

```yaml
- question: "A message links to bluebird.example.account-check.example/login. Who owns that site?"
  type: multiple-choice
  options:
    - "bluebird.example, as it stands first"
    - "account-check.example"
    - "login, as it stands last"
    - "both names own it together"
  answer: 1
  explanation: "Cut at the first single slash. The last two parts are account-check.example. The owner put bluebird.example in front to fool you, and what stands behind the slash is only a page."

- question: "What does https tell you about a site?"
  type: multiple-choice
  options:
    - "That the owner has been checked and found to be honest"
    - "That nobody on the way can read what you send"
    - "That the browser found no harmful files on it"
    - "That the page is true and up to date"
  answer: 1
  explanation: "It protects the way, not the end of the way. A cheat can have https too, so what you type may go safely to the wrong person."

- question: "A page has https, a known logo and the known name behind the first slash. That shows it is the real site."
  type: true-false
  answer: false
  explanation: "Anybody can have https and a logo. Behind the slash the owner can write any word. Only the name before the first single slash counts."

- question: "In https://store.example.com/products/shoes, the owner of example.com decides what “store” and “shoes” stand for."
  type: true-false
  answer: true
  explanation: "The name before the first single slash that was registered is example.com. “store” is a part that its owner added in front, and “shoes” names a page."

- question: "Kim says: “I look for .com and take the word before it.” Show with a made-up address where this rule fails, and give a better one."
  type: short-answer
  answer: "For example bluebird.com.account-check.example/login. Kim finds bluebird, but the owner is account-check.example. Better: cut at the first single slash, then read the last two parts from the right."
  explanation: "The false name stands in front on purpose, as we read from the left. Some endings, such as .co.uk, have two parts, and then you take one part more."
```

## Explainer

A message says that your library card ends today and gives a link. One look at the address can save you.

An address has parts. “https://” says how to fetch the page. Then comes the name. After the first single slash comes the page.

Https puts what you send into secret code on the way. Without it, others may read or change it, and browsers warn “Not secure”. Browsers show https with a padlock or another small sign beside the address. It speaks about the way, not about the people.

**Worked example:** https://bluebird.example.card-renew.example/library/login

1. Skip https://.
2. Cut at the first single slash. Left is bluebird.example.card-renew.example.
3. Go from right to left and take two parts: card-renew.example. That is the owner.
4. Compare it with the name you know, bluebird.example. It is not the same, so close the page.

Why does the trick work? Whoever registers a name may put any words in front of it with dots, and any words behind the slash.

A part in front is called a subdomain, and it can be honest too: shop.bluebird.example belongs to bluebird.example.

The rule has a limit. Some endings have two parts, such as .co.uk, and there you take three parts.

Behind the slash stands the path to the page. It looks like folders, but today it is often only a label. After “?” come notes for the site, and after “#” a place in the page.

The address cannot tell you whether a shop is honest or an article true. For that, look elsewhere. The safest address is one you typed yourself or saved earlier, not one that was sent to you.
