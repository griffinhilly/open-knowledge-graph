---
id: wifi-and-network-basics
title: WiFi and Network Basics
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: internet-safety-basics
  type: hard
- id: password-security
  type: soft
- id: internet-connectivity-basics
  type: soft
tags:
- wifi
- networking
- router
- security
stage: abstract-reasoning
status: validated
---

# WiFi and Network Basics

## Core Idea
Wi-Fi is radio between your device and a router. All devices at one router form a local network, and the router joins it to the internet. The Wi-Fi password decides who may join, and the admin password who may change the router. HTTPS closes the traffic between your browser and the website, on a strange Wi-Fi too.

## How It's Best Learned
1. Draw the router and all that hangs on it, at home, in a library or in a made-up house.
2. Draw the border between local network and internet.
3. Cut the line to the outside in your drawing. What still works?
4. Put in the three locks.
5. Ask the router’s owner: does it have its own password for settings, and does it get updates?
6. Next time you see a public Wi-Fi, ask who runs it and how you could tell.

If you get stuck, follow one page from the website to your screen. A partner can help, but you can also do each step alone.

## Common Misconceptions
- “Wi-Fi and internet are the same.” A printer works without internet, and a phone gets internet without Wi-Fi.
- “More bars mean faster internet.” They measure only the stretch to the router.
- The Wi-Fi password does not guard the settings. That is another password.
- “HTTPS means an honest site.” It only closes the way.
- “Every public Wi-Fi is a trap.” Most sites are encrypted today.

## Questions

```yaml
- question: "A café’s Wi-Fi has a password on the wall. What keeps the message that you type into a web page closed to the other guests?"
  type: multiple-choice
  options:
    - "The password on the wall"
    - "The number of bars"
    - "HTTPS"
    - "The admin password of the router"
  answer: 2
  explanation: "All guests know the password on the wall. HTTPS closes the traffic from your browser to the website. It does not say whether the site is honest."

- question: "Ten devices at home share one public address. How does each get its own pages?"
  type: multiple-choice
  options:
    - "The provider gives each device a secret address"
    - "Only one device can use the internet at a time"
    - "The router remembers which device asked for what"
    - "Each website keeps a list of all your family’s devices"
  answer: 2
  explanation: "The router passes each answer back to the device that asked, which is called network address translation. The website sees only the home’s address."

- question: "More bars on your device mean that the internet is faster."
  type: true-false
  answer: false
  explanation: "Bars show only how well your device hears the router. The line to the provider can still be slow."

- question: "Somebody who knows only your Wi-Fi password can join your network, but needs another password to change the router."
  type: true-false
  answer: true
  explanation: "The Wi-Fi password lets you join, and the admin password opens the settings. If it is still the one from the manual, it guards little."

- question: "The line of the provider is cut. What still works at home, and why?"
  type: short-answer
  answer: "What stays within the local network: printing by Wi-Fi, or sending a photo from the phone to the laptop if sharing is set up. The router still joins them. Web pages do not come."
  explanation: "Local network and internet are two things, and the router is the gateway between them."
```

## Explainer

A page that you open goes through four stretches: your device, the router, the provider and the website. Wi-Fi is only the first one, radio to the router. The provider is the company that brings the internet to your home.

The router gives each device a local address, such as 192.168.1.23. It holds only in this home, like a room number in a hotel. To the outside, the home mostly shows one public address. The router remembers which device asked for what. This is called network address translation.

Here is an example. The line to the provider is cut.

1. Laptop to router: works, and the bars are full.
2. Laptop to printer: works, because both hang on the router.
3. Laptop to a web page: does not work.
4. Phone with mobile data: works, because it skips the router.

So Wi-Fi is not the internet.

There are three locks. The Wi-Fi password decides who may join. The admin password decides who may change the router. HTTPS closes what you send to a site, on the way.

A good Wi-Fi lock is WPA3 or WPA2 with a long password. It scrambles the radio stretch.

Public Wi-Fi is mostly fine today because of HTTPS. Find out the right name. Type no password that the network has no business with. Heed your browser’s warnings.

HTTPS says nothing about honesty. A trick page can have it too.

Speed depends on the narrowest stretch. Bars show only the first one.

The router belongs to somebody. Tell that person what you found, and change nothing alone.
