---
id: operating-systems-introduction
title: Introduction to Operating Systems
domain: computer-science
course: operating-systems
prerequisites:
- id: hello-world
  type: soft
builds-toward:
- kernel-mode-and-privilege-levels
- process-concept
- paging
tags:
- foundational
- os-concepts
- resource-management
stage: abstract-reasoning
status: validated
---

# Introduction to Operating Systems

## Core Idea
The operating system, or OS, is the software between your apps and the machine. It shares the machine among the programs and gives them simple orders for complicated devices. It also keeps the programs apart. Windows, macOS, Linux, Android and iOS are operating systems. An app does not work the disk or the camera itself; it asks the OS.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Choose one tap, such as saving a note.
2. Write what you see. Then write what must happen in between.
3. Go through three questions. What is shared? What is made simple? What is guarded?
4. Play the part that hands out turns, called the scheduler, on squared paper. Three programs share one core, one box each in turn.
5. Compare this with another rule, where each program runs to its end.
6. Take a second tap and see which steps come back.

If you are stuck, ask who owns the thing that is needed: the disk, the screen or the memory. That is where the OS comes in.

## Common Misconceptions
- “The OS is the desktop with its icons.” That is the part you see. The kernel below does the work, also in devices with no screen.
- “Apps work the hardware themselves.” They ask the OS by a system call.
- “One core runs all my programs at the same moment.” It switches between them very quickly. With several cores, several really run together.
- “If one app crashes, all is lost.” Each has its own memory. Only what that app had not saved may be gone.
- “The OS makes every app safe.” It keeps apps apart. It cannot tell whether an app does its job well or honestly.

## Questions

```yaml
- question: "A text program saves to a built-in disk and to a USB stick with the same order. Why does that work?"
  type: multiple-choice
  options:
    - "Both devices are built alike inside"
    - "The program itself knows every kind of device"
    - "The stick copies itself onto the disk"
    - "The OS hides the difference between them"
  answer: 3
  explanation: "The program says write. The OS and the driver for each device do the rest. The two devices are built quite differently inside."

- question: "What could happen if nothing kept the memory of programs apart?"
  type: multiple-choice
  options:
    - "All programs would run at only half their speed"
    - "A bug in one could spoil another’s data"
    - "The screen could show only one color"
    - "Programs would refuse to start at all"
  answer: 1
  explanation: "A program could write anywhere, by mistake or on purpose. Speed and color have nothing to do with it."

- question: "An app normally asks the OS to save a file and does not work the disk itself."
  type: true-false
  answer: true
  explanation: "Such a request is called a system call. The OS checks it, finds a place, and lets the driver do the writing."

- question: "One processor core can run three programs in exactly the same moment, if they are small."
  type: true-false
  answer: false
  explanation: "A core gives them turns, so quickly that it looks like the same moment. Size does not matter. With more cores, several programs can really run together."

- question: "Why is it not enough that every programmer promises to share the machine fairly?"
  type: short-answer
  answer: "Programs have bugs, and some are written to do harm. One that never hands on the processor, or writes into the memory of others, would stop or spoil everything. The OS can take the processor back and close off the memory."
  explanation: "Some early systems did rely on programs handing on the processor by themselves. One stuck program could then stop the whole machine."
```

## Explainer

Picture a kitchen with one stove and many cooks. Somebody has to say who cooks when. Somebody has to keep the cupboards apart. In a computer, that somebody is the operating system, or OS. It is only a picture, though: a core changes programs many times a second.

The OS has three jobs. It shares the machine: music plays while you type, because both get turns. It makes things simple: the same Save works on a disk and on a USB stick. It keeps programs apart: one app crashes, and the others go on.

The kernel is the central part of the OS, and it does the work below the icons. A driver is the part that knows one device. A system call is how a program asks the OS for something.

Now follow the turns from start to end. There is one core. Program A needs 3 turns, B needs 1 and C needs 2. They take one turn each, in the order A, B, C, and a finished program drops out:

```
A B C A C A
```

B is done after 2 turns, C after 5 and A after 6. If each ran to its end, A would finish after 3, B after 4 and C after 6. So B, the short one, gains, and A waits longer.

Now you save a note. The app asks the OS. The OS checks that the app has the right and finds space. The driver writes. Then the app hears that it is done.

The OS cannot do everything. It does not know whether an app adds correctly, or whether it is honest.

Phones, game consoles and many cars have an OS. A very simple device may do without one.

Try the turns on squared paper. Draw one box for each turn a program needs. Cross out a box each time it gets the core. A program with no boxes left leaves the line. Then ask who gained and who waited. Change the numbers and do it again. You are doing by hand what the OS does many times a second.
