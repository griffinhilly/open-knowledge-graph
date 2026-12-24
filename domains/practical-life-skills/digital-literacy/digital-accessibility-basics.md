---
id: digital-accessibility-basics
title: Digital Accessibility Basics
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: effective-web-searching
  type: soft
- id: email-fundamentals
  type: soft
builds-toward: []
tags:
- accessibility
- inclusive-design
- assistive-technology
stage: concrete-operations
status: validated
---

# Digital Accessibility Basics

## Core Idea
Digital accessibility means designing and using technology so that people with disabilities — including visual, auditory, motor, and cognitive impairments — can fully participate. This includes understanding built-in accessibility features on your devices (screen readers, magnification, voice control, closed captions, high-contrast modes) and knowing how to create accessible content yourself (adding alt text to images, using proper heading structure, choosing sufficient color contrast, and captioning videos). More than 1 in 4 grown-ups in the United States has some type of disability (CDC). The same design also helps people in a noisy place, in bright sun, with an arm in a cast or with a small screen.

## How It's Best Learned
Start with captions. Turn the sound off, turn captions on, and note what they leave out. A podcast or a talk can come with a transcript, which is all its words to read. Then make the text larger, try the magnifier, strong contrast and less motion, write by voice, and move through a page with the Tab key alone.

Then try a screen reader, and first learn how to turn it off. On Windows, the Windows key, Ctrl and Enter start and stop Narrator. On an iPhone, ask the voice assistant to turn VoiceOver on or off, or go to Settings, Accessibility. On Android, go to Settings, Accessibility, TalkBack. On a phone a tap then only reads aloud and a double tap opens. Set a quiet volume before headphones go on. Find one thing on a page you know, by ear, for five minutes, and note where the page helped and where it blocked you. This shows you how a page is built. It does not show what a disabled person's life is like, and practiced users are fast. If you use such a tool yourself, show it to somebody.

Then mend a page of your own: real headings, link names that make sense alone, words for pictures, dark on pale. The best test is to ask somebody who uses these tools.

Use a device whose owner agrees. A child asks a grown-up before changing settings. If you are stuck with the screen reader on, turn it off with the voice assistant or the same keys.

## Common Misconceptions
- Accessibility is only for people with a lasting disability. It also helps with a broken arm, in bright sun, in a noisy room and in old age.
- It is hard and expensive. Headings, link names, words for pictures and strong contrast cost little if done from the start. Captions and mending an old site take more work.
- A checker program finds everything. In a UK government test the best single tool found about 4 in 10 of the planted barriers, and all tools together 7 in 10. A program can see that alt text exists, not whether it makes sense.
- Big bold letters are a heading. A screen reader only knows a heading made with the heading style.
- Every picture needs a description. A picture that only decorates gets empty alt text.

## Questions

```yaml
- question: "A web developer adds descriptive alt text to all images, uses proper H1/H2/H3 heading tags, and ensures color contrast meets WCAG thresholds. Which users benefit from these changes?"
  type: multiple-choice
  options:
    - "People who are blind, and nobody else"
    - "People who have turned on a special mode in the browser"
    - "People who listen, see little, skim, or sit in bright sun"
    - "People who have asked for a version of their own"
  answer: 2
  explanation: "Accessible design benefits a much broader population than just people with permanent disabilities. Alt text helps screen reader users AND search engines indexing images. Heading structure helps screen reader users navigate AND sighted users scanning a page. Good contrast helps users with low vision AND anyone viewing a screen in bright sunlight. Accessible content is better-structured content — it works better for everyone, which is the key mental model shift the topic calls for."

- question: "An accessibility auditor runs an automated checking tool on a website and receives a report showing zero violations. The auditor should conclude that..."
  type: multiple-choice
  options:
    - "The site is accessible, and the check is finished"
    - "The tool looked at every part, so nothing is left"
    - "The tool found nothing, and people must still test it"
    - "The site can now be certified as accessible"
  answer: 2
  explanation: "Tools miss a lot. In a UK government test with planted barriers the best single tool found about 4 in 10. Another count, by a company that makes such a tool, came to more than half of the issues. A tool sees that alt text is there, not whether it is useful. It cannot tell whether the order makes sense when read aloud. So people test too, best with those who use these tools every day."

- question: "Digital accessibility only benefits people with permanent disabilities like blindness or deafness, and provides no meaningful value to other users."
  type: true-false
  answer: false
  explanation: "This is the most common accessibility misconception. Accessibility benefits people with temporary impairments (broken arm, eye surgery recovery), situational impairments (noisy room, bright sunlight, one hand occupied), aging-related changes, and people using small screens or slow internet. Captions help people in noisy environments. High contrast helps people outdoors. Alt text helps search engines. More than 1 in 4 grown-ups in the US has a disability, and accessible design helps them and many others."

- question: "Using the built-in heading styles (H1, H2, H3) in a word processor or web editor, rather than just making text visually large and bold, improves accessibility for screen reader users."
  type: true-false
  answer: true
  explanation: "Screen readers allow users to navigate a document by jumping from heading to heading — but only if those headings are marked with actual semantic heading tags, not just styled text. Text that looks like a heading visually but is coded as ordinary paragraph text with large bold formatting appears to a screen reader as one undifferentiated block, with no navigational structure. Proper heading tags give the page a skeleton that both screen readers and search engines can traverse."

- question: "Why is 'accessibility is a feature I add for a small audience' the wrong mental model for digital accessibility? What is the better mental model, and what evidence supports it?"
  type: short-answer
  answer: "The better mental model is: accessible content is better-structured, more clearly written content that works better for everyone. Evidence: more than 1 in 4 grown-ups in the US has some disability, and accessibility also helps people with an injury, in bright sun or a noisy room, in old age, or with slow internet. Practices that help screen reader users — clear headings, meaningful link text, alt text — also help sighted users scanning, search engines indexing, and anyone with a slow connection that blocks images from loading."
  explanation: "Framing accessibility as a 'niche add-on' leads to it being deprioritized or skipped. Framing it as 'good structure that benefits all users' integrates it into normal content creation. The same practices that let a blind user navigate a document also make it easier to skim, search, and reuse. This reframe is what makes accessible design sustainable — it is not extra work for a small audience, it is quality work for everyone."
```

## Explainer

People use the same page in different ways. By eye, by ear, by touch, by keys or by voice. Maybe you do too.

Many computers and phones have helpers built in. Captions write the spoken words, and sounds such as a doorbell, on the picture while it runs. A transcript is all the words of a talk, ready to read. A screen reader is a program that says aloud what is on the screen. A magnifier makes one part of the screen big. With voice typing you speak, and the words are written. With keyboard control, Tab goes from link to link and Enter opens. No mouse is needed. Strong contrast means dark on pale, or pale on dark. The setting for less motion can stop things from sliding and flashing.

A helper can only do well with a well-made page. If you make a page, you can do four things.

First, add alt text. These are words stored with a picture, and the screen reader says them. Tell what the reader needs from the picture. For a lost jacket, tell its marks. For a drawing of a knot, tell where the rope goes. For a picture button, say what it does, such as print. A picture that is only for looks gets empty alt text. Words that stand only in a picture go into its alt text.

Second, use the heading style for headings, not just big letters. Then a screen reader can jump from one heading to the next.

Third, write link words that make sense alone. Prices at the swimming pool says much more than Click here.

Fourth, never use color alone. Write open and closed, as well as using green and red.

This helps others too, like captions in a room where a baby sleeps. And the person who uses a tool every day knows best what helps. So ask them.
