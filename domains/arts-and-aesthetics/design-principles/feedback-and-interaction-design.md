---
id: feedback-and-interaction-design
title: Feedback and Interaction Design
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: micro-interactions-feedback
  type: hard
- id: user-experience-fundamentals
  type: soft
- id: affordance-signifiers-usability
  type: soft
builds-toward:
- ui-design-fundamentals
- motion-design-and-animation-principles
tags:
- feedback
- interaction
- response
- communication
- affordance
stage: abstract-reasoning
status: validated
---
# Feedback and Interaction Design

## Core Idea
Using a machine is like a talk: you do something, and it answers. A good answer comes at once, says clearly what happened and is as loud as the matter needs. When something goes wrong, it says what is wrong and how to mend it. It blames nobody, and it never says “done” before it is done.

## How It's Best Learned
1. Choose a small form, such as borrowing a boat: name, day and number of people.
2. Write a slip for each answer: while you fill it in, after a mistake and while it is sending. Also when it has arrived or failed.
3. Play it. One person fills it in, and the other answers only with slips.
4. Make three mistakes on purpose.
5. Write the missing slips.
6. Read all slips aloud without looking at the form. Do they still make sense?
7. Order them by weight. Which one must nobody miss?

If you work alone, change chairs to play both sides. If you are stuck, begin with “The date is missing” and add what to do.

## Common Misconceptions

- “A red frame says enough.” It says that something is wrong, not what.
- “Ask before each step, then nothing can go wrong.” People soon press “Yes” without reading.
- “The louder, the safer.” If all is loud, the alarm is not heard either.
- “If the program works, it needs no answer.” People press again when nothing happens.
- “A small lie is kind.” “Sent” without a signal costs trust.

## Questions

```yaml
- question: "50 people press “Order”. For five seconds nothing seems to happen, and 12 of them press again. Each press counts. How many orders arrive?"
  type: multiple-choice
  options:
    - "12"
    - "38"
    - "50"
    - "62"
  answer: 3
  explanation: "50 and 12 more. An answer at once would prevent the second press."

- question: "A program shows fireworks each time you tick a small task. What is wrong with this answer?"
  type: multiple-choice
  options:
    - "it is too loud for a small matter"
    - "it comes too late"
    - "it does not tell what has happened"
    - "it is too quiet to be noticed"
  answer: 0
  explanation: "A check mark is enough. After the tenth time the show only takes up time."

- question: "While a form is being sent, the button should look the same as before."
  type: true-false
  answer: false
  explanation: "Then nobody knows whether the press was noticed. “Sending …” tells them."

- question: "A message should say “Saved” only after the file has really been saved."
  type: true-false
  answer: true
  explanation: "People rely on it and close the program. A false “Saved” is worse than none."

- question: "A box for the number of people turns red, with the word “Invalid”. At most 6 are allowed. Write a better message and say why it is better."
  type: short-answer
  answer: "“The boat holds 6 people at most. Please choose 1 to 6.” It says what is wrong and what will work, and it does not blame."
  explanation: "“Invalid” only says that something is wrong."
```

## Explainer

You tell a friend something and get no answer. So you say it again. With machines it is the same. An answer from a machine is called feedback.

A good answer has three qualities. It comes at once: a button changes as you press it. It is clear: it says “Saved” after your file is saved. It has the right weight: a small tick for a small task, not fireworks.

Some work takes longer. Then the program first says “Sending …”. Later it says “Sent”. It never says “Sent” too soon.

A good error message stands beside the box. It uses plain words and says what will work. It keeps all that you typed, and it blames nobody.

Here is an example. A boat holds at most 6 people, and you type 9. In a first try, the form shows a red frame. You do not know why. In a second try, it says “Invalid”. In a third try, it says “The boat holds 6 people at most. Please choose 1 to 6.”

Then you type 6 and press “Book”. You read “Booking …” and after two seconds “Booked for Saturday, 6 people. Undo?” Each good answer says what happened, how things stand or what you can do.

Should a program offer undo, or ask first? For a song removed from a list, undo is enough. Before a whole account is deleted, it should ask and name what will be lost. A question that comes forty times a day is no longer read.

The answer must reach everybody. Color alone is not enough, so add a word and a sign. A screen reader, which reads the screen aloud, should read the message without moving the person away.

Feedback should also be fair. A button says “No, thanks” and not “No, I like to waste money”.
