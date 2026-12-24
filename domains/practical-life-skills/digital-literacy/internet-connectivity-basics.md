---
id: internet-connectivity-basics
title: Internet Connectivity Basics
domain: practical-life-skills
course: digital-literacy
prerequisites: []
builds-toward:
- web-browser-essentials
- wifi-and-network-basics
tags:
- internet
- connectivity
- networks
- wifi
- broadband
stage: concrete-operations
status: validated
---

# Internet Connectivity Basics

## Core Idea
The internet is a global network of computers that communicate through standardized protocols. To access it, you need a device, a connection method (broadband, WiFi, mobile data), and an Internet Service Provider (ISP). Understanding how you connect, connection types, and basic network security helps you troubleshoot issues and protect your information.

## How It's Best Learned
Find the pieces: where the line comes in, the modem, the router (often one box), and your device. Only look: touch no plug, cable or button, open no wall box, and do not climb to a dish or a roof. Draw them as a chain and write what each one passes on.

Play it with people or cups. A message goes from the laptop to the website and back. Take one piece out and say what the laptop would show.

Then test. Is only one device offline, or all of them? If only one, look near the device. If all, look at the modem and the provider.

Measure the speed beside the router and in the farthest room, three times each. Keep your eyes on the way, not on the screen, and keep cables out of the way of feet.

If somebody has to restart the boxes, that is the job of the person who looks after them. That person unplugs both, waits at least 30 seconds, and plugs in the modem first, then the router.

If you are stuck, ask only one question: what still works?

## Common Misconceptions
- Wi-Fi and the internet are the same. Wi-Fi is the piece between your device and the router. You can have it without internet, and internet without it.
- A faster plan makes every website faster. It helps with films and big files. A small page may also wait for the website itself or for a weak Wi-Fi.
- A password on the Wi-Fi keeps me safe from everything. It keeps strangers off the network, but false messages and bad downloads still come through.
- No page loads, so the router is broken. Look which devices are affected first.
- Modem and router are two names for one thing. They do two jobs, but often sit in one box.

## Questions

```yaml
- question: "Your laptop shows 'Connected to WiFi' but no websites will load. What is the most likely explanation?"
  type: multiple-choice
  options:
    - "The websites are all closed at this hour, since Wi-Fi is the internet"
    - "The Wi-Fi password is wrong and must be typed again"
    - "The router has lost its way to the internet"
    - "The browser is broken and must be installed again"
  answer: 2
  explanation: "WiFi only covers the link between your device and your local router — nothing more. 'Connected to WiFi' means your device successfully reached the router. Whether the router has a working internet connection is a separate question. The router could have lost contact with the ISP (modem issue, service outage, unpaid bill), leaving you connected locally but cut off from the internet. This is one of the most common troubleshooting situations, and understanding the chain (device → router → modem → ISP → internet) tells you where to look."

- question: "Which home internet connection type typically provides the highest speeds and most reliable signal?"
  type: multiple-choice
  options:
    - "DSL — it uses the existing telephone network, which is extremely reliable"
    - "Cable — coaxial TV cables always outperform every other technology"
    - "Mobile data (5G) — cellular towers are the most modern infrastructure"
    - "Fiber — light in glass cables carries the most and stays the steadiest"
  answer: 3
  explanation: "Fiber-optic connections transmit data as light through glass cables, with far greater bandwidth potential and signal stability than copper-based alternatives (DSL, cable). DSL uses phone lines and is mostly slower, more so far from the station of the provider. Cable is fast and in many places, but neighbors share a line, so it can slow down in the evening. 5G can be fast but changes with the place and the number of users. Satellite reaches places without lines. Fiber is mostly the fastest and steadiest, but it is not laid everywhere."

- question: "A WiFi password using WPA2 encryption prevents unauthorized devices from joining your local network, which means your internet connection is secure from all outside threats."
  type: true-false
  answer: false
  explanation: "A WiFi password only controls who can join your local network — it prevents strangers from connecting to your router and using your bandwidth or seeing local traffic. It does nothing against threats that operate at higher levels: a phishing email, a malicious website, or malware you download all bypass WiFi security entirely because they reach you through the internet connection itself, which your password-protected WiFi happily carries. Think of the WiFi password as locking the front door — necessary, but not a substitute for security inside the house."

- question: "Your router can show all devices as 'connected' while you have no internet access, because WiFi connectivity and internet connectivity are two separate things."
  type: true-false
  answer: true
  explanation: "WiFi is just the wireless link between devices and the router — the local network. The router connects to the internet through a modem and your ISP. If the modem loses connection, or the ISP has an outage, or the router's WAN port fails, all your devices can still connect to each other over WiFi but none can reach the internet. The status 'connected to WiFi' means the device-to-router link works; it says nothing about the router-to-internet link."

- question: "Explain the difference between WiFi and the internet. Why can you be 'connected to WiFi' but still have no internet access?"
  type: short-answer
  answer: "WiFi is the wireless technology that connects your device to your local router — it's the on-ramp to your home network. The internet is the global network that exists beyond your router, accessed through your modem and ISP. A 'Connected to WiFi' status only means your device reached the router. If the router has no working path to the internet (ISP outage, modem failure, etc.), you have local network access but no internet access."
  explanation: "The device → router → modem → ISP → internet chain has multiple independent links, each of which can fail. WiFi status only confirms the first link. Knowing this lets you troubleshoot: if WiFi is connected but internet is down, the problem is downstream of the router — check the modem, call the ISP, or power-cycle the router. If WiFi itself is failing, the problem is between your device and the router."
```

## Explainer

When you open a website, your message travels along a chain. It starts at your device, such as a laptop, phone or tablet. Then it goes to the router, the modem and your internet provider. At the end is the computer that stores the website. The page comes back the same way, in the other direction.

The router is a box that shares the internet among the devices at home. The modem joins your home to the line outside. Often one box does both jobs. The provider is the company that sells you the internet. If the provider has a fault, no device at home gets a page over that line.

Your device can reach the router in two ways. Wi-Fi uses radio through the air. Ethernet uses a network cable.

Lines into the home differ too. Fiber sends light through thin glass threads. It is often the fastest where it has been laid. Cable internet uses the kind of line that brings TV. DSL uses the telephone line. A satellite dish looks up to space. That helps a farm that no line reaches.

A phone can also use mobile data. It reaches a tower nearby by radio, with no router. This works in a park, but many plans have a monthly limit.

How do you find the broken piece? Does only one device or one room fail? Look between that device and the router. Maybe airplane mode is on, the password is wrong or you are too far away. Does every device fail, or say Connected, no internet? Then look past the router, at the modem, line or provider. If no device even finds the Wi-Fi, the router itself may be off.

A full Wi-Fi sign only shows the first piece. The page may still stay empty.

A Wi-Fi password keeps strangers off your network. It does not check websites or messages for you.
