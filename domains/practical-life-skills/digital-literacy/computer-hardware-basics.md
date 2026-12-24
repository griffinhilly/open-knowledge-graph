---
id: computer-hardware-basics
title: Computer Hardware Basics
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: computer-parts-identification
  type: soft
builds-toward:
- operating-system-fundamentals
- device-security-desktop-mobile
tags:
- hardware
- components
- computers
- peripherals
stage: concrete-operations
status: validated
---

# Computer Hardware Basics

## Core Idea
A computer consists of physical components (CPU, RAM, storage, power supply) and peripherals (monitor, keyboard, mouse) that work together to process and display information. The CPU is the 'brain' that executes instructions, RAM is temporary working memory, and storage holds files permanently. Understanding these parts helps you troubleshoot problems, maintain devices, and choose appropriate equipment.

## How It's Best Learned
Do not open any machine. A damaged phone or laptop battery can burn, and a power supply can hold a dangerous charge even when it is unplugged. Repairs inside are for a trained person.

Start with a model. A tray that holds three sheets is the memory (RAM), a box is the storage drive, and you are the processor. Sheets on the tray are open programs. Copies in the box are saved. Tip the tray empty for a power cut and see what is left.

Next, look up two numbers on your own machine, memory (RAM) and storage. Change nothing.

- **Windows:** Start, Settings, System. Memory is under About, storage under Storage.
- **Mac:** Apple menu, About This Mac for memory. System Settings, General, Storage for the other.
- **Chromebook:** search for Diagnostics in the Launcher for memory. Settings, System preferences, Storage management for the other.
- **iPhone or iPad:** Settings, General. It shows storage only.

Say which number is for open things and which is for kept things. Last, read an advertisement. Which number would matter for a person you know?

## Common Misconceptions
- "RAM and storage are the same." Both are counted in gigabytes, so many people mix them up. Memory empties without power, and storage keeps.
- "Closing programs makes room for photos." It frees memory, not storage.
- "A faster processor always helps." It helps when the processor is what holds you back. First find out what is slow.
- "Email and news need the most expensive computer." A simple machine that still gets updates does them well.

## Questions

```yaml
- question: "Your computer is quick with three browser tabs and crawls with forty. A meter shows that the memory is full. Which part is most likely holding it back?"
  type: multiple-choice
  options:
    - "The processor, since it has to count every tab that is open"
    - "The storage drive, since every tab is saved as a file"
    - "The memory (RAM), since there is no room left for what is open"
    - "The power supply, since each tab needs more electricity"
  answer: 2
  explanation: "When memory is full, the computer keeps part of it on the storage drive, which is much slower. Closing tabs helps at once. Slowness can have other causes too, such as a busy processor or a slow network, so look at the meter before you buy anything."

- question: "Which of the following best explains why replacing a hard drive (HDD) with a solid-state drive (SSD) often makes an older computer feel dramatically faster?"
  type: multiple-choice
  options:
    - "SSDs have a faster CPU built in, so calculations complete more quickly"
    - "SSDs eliminate the need for RAM by storing data more efficiently"
    - "SSDs find and read data much faster, and many everyday tasks wait for the drive"
    - "SSDs generate less heat, allowing the CPU to sustain higher clock speeds"
  answer: 2
  explanation: "Starting the computer and opening programs means reading a lot from the drive. A hard disk must turn and move its arm to each place, while an SSD has no moving parts. How much faster it feels depends on the drives and on the job."

- question: "RAM and storage both hold data on your computer, so they can be used interchangeably — more of one can substitute for less of the other."
  type: true-false
  answer: false
  explanation: "RAM and storage are fundamentally different. RAM is volatile (loses data when power is cut), extremely fast, and holds actively-used information. Storage is permanent, slower, and holds files when the computer is off. While the OS can use storage as 'virtual RAM,' this substitution causes dramatic slowdowns. They serve different roles and cannot truly substitute for each other."

- question: "For email and web browsing, a faster processor is always the best thing to pay for."
  type: true-false
  answer: false
  explanation: "It depends on what is slow. Web pages do use the processor, so a very old one can hold them back. But often the cause is full memory, an old hard disk or a slow network. Find the cause before you pay."

- question: "What is the key difference between RAM and storage, and why does the distinction matter when diagnosing a slow computer?"
  type: short-answer
  answer: "RAM is fast working space that empties when the computer is off. Storage is slower and keeps files without power. If the computer is slow only when many things are open, full RAM is a likely cause. If every start and every program is slow, an old hard disk is a likely cause. A meter in the system shows which one is busy."
  explanation: "Both are counted in gigabytes, so they are easily mixed up. One sign is a hint, not a proof."
```

## Explainer

A computer is, at its core, a machine that moves information between storage locations at high speed while performing arithmetic and logic operations on it. Every piece of hardware in a computer serves one of three roles: **processing** (computing), **memory** (holding information temporarily while it is being used), or **storage** (holding information permanently when the computer is off). Understanding which role each component plays unlocks the ability to diagnose problems, make purchasing decisions, and understand why computers behave the way they do.

The **CPU** (central processing unit), or processor, carries out the steps of every program. A modern one does billions of simple steps each second. For letters and email it waits most of the time, for you or for the network. It is busy with editing films, games and large calculations, and also with heavy web pages. A faster processor helps only when the processor is what you are waiting for.

**RAM** (random-access memory) is the computer's working space — the area where it holds information that is actively in use. When you open an application, the computer copies it from storage into RAM because RAM is far faster to read and write. RAM is **volatile**: it loses all its contents when power is cut. If you are running too many applications simultaneously and run out of RAM, your computer begins using a portion of your storage drive as "virtual RAM" — a process called **paging** or **swapping** — which is dramatically slower and causes the sluggishness you may have experienced on an overloaded computer. The confusion between RAM and storage is understandable because both are measured in gigabytes, but they are fundamentally different: RAM is fast and temporary; storage is slow (relatively) and permanent.

**Storage**, a hard disk (HDD) or a solid-state drive (SSD), keeps your files, programs and the system without power. A hard disk has turning plates and a moving arm. An SSD has no moving parts, is silent and is mostly much faster; how much depends on the drives and the job. An old computer with a hard disk often feels much quicker with an SSD. A trained person can put it in, and all files are copied first. The **motherboard** joins all the parts, and the **power supply** turns power from the wall into what the parts need. The graphics chip works out the picture, the fan blows warm air out, and the Wi-Fi chip talks to the network without a cable. The battery runs a laptop away from the wall. Never open a power supply, a phone or a laptop yourself. Signs are hints: a slow start, clicking noises or files that open with errors may point to the drive, and sudden switching off may point to heat, the battery or the power supply. Copy your files first, then ask for help.

