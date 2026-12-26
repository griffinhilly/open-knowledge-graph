---
id: heuristic-evaluation-in-design
title: Heuristic Evaluation in Design
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: design-critique-and-feedback
  type: hard
- id: user-experience-fundamentals
  type: soft
builds-toward:
- design-process-and-iteration
- user-centered-design-thinking
tags:
- evaluation
- critique
- usability-testing
stage: abstract-reasoning
status: validated
---

# Heuristic Evaluation in Design

## Core Idea
A heuristic is a rule of thumb. In a heuristic evaluation a few people check a design against a short list of such rules. The best-known list has ten rules and is by Jakob Nielsen. Each checker looks alone, and then the lists are joined. It is quick and works even on a paper drawing. It finds what trained people can foresee; watching real users finds what they cannot.

## How It's Best Learned
1. Learn four of Nielsen’s rules first: show what is going on, give a way back, recognize rather than remember, prevent errors.
2. Take one small thing: a ticket machine, a clock radio or a page you know.
3. Look alone, one rule at a time.
4. For each problem write the place, the rule and what happens to the user.
5. Give it a number from 0 to 4.
6. Compare your list with a partner’s, or with one you make tomorrow.

If you are stuck, do one task slowly. Note each moment when you hesitate.

## Common Misconceptions
- “If no rule is broken, the design works.” The list has found nothing; users may still get lost.
- “Checking by a list replaces testing with people.” The two find different things.
- “It is best to check together.” Look alone first, or the first remark steers everyone.
- “A finding is what I do not like.” It says what a user cannot do, where, and by which rule.
- “All problems weigh the same.” Ask how often, how bad, and whether it comes back.

## Questions

```yaml
- question: "Five checkers find no broken rule in an app. What do they know?"
  type: multiple-choice
  options:
    - "that users will find it easy"
    - "that the list has turned up nothing"
    - "that no more tests are needed"
    - "that the ten rules are out of date"
  answer: 1
  explanation: "The check finds what trained people can foresee. Nobody has watched a user yet."

- question: "Why does each checker look alone first?"
  type: multiple-choice
  options:
    - "It is more polite."
    - "It saves the cost of paper."
    - "Each notes things that the others miss."
    - "The rules do not allow any talk at all."
  answer: 2
  explanation: "The first remark would steer all eyes. Nielsen found that one checker saw about 35 percent of the known problems on average, so several separate lists are worth joining."

- question: "You can check a paper drawing of an app against Nielsen’s rules."
  type: true-false
  answer: true
  explanation: "Nothing has to work yet. That is why the check is useful early."

- question: "A check against ten good rules finds every problem that users will have."
  type: true-false
  answer: false
  explanation: "People read words in their own way and do things that nobody foresaw. You see that only when you watch them."

- question: "What can a check by rules find, and what only a test with users?"
  type: short-answer
  answer: "For example: the check finds what can be foreseen, such as a missing “Cancel” or an unclear error message. The test shows what real people do, such as reading a word in another way than you meant."
  explanation: "Neither is the better one. Doing the check first saves the testers’ time."
```

## Explainer

A ticket machine swallows your coin and stays dark. You feel that something is wrong. A rule of thumb gives it a name: the machine does not show what is going on.

A **heuristic** is a rule of thumb. In a **heuristic evaluation**, a few people check a design against a short list of such rules. The best-known list is by Jakob Nielsen. It has ten rules. A first version, made with Rolf Molich, dates from 1990, and Nielsen revised it in 1994.

Here are five of the rules. **Show what is going on:** after you press Start, the machine says it is working. **Give a way back:** you can cancel. **Speak the user’s language:** it says “card number”, not a code name. **Recognize rather than remember:** you pick from a list. **Prevent errors:** it asks before it deletes.

Here is one check from start to end. A page called “Book a court” has a field marked “Court code (see entrance hall)”. A “Delete my account” button sits beside “OK”. Checker one notes that you must remember the code, and gives it severity 3. Checker two notes that Delete is beside OK and nothing asks first, and gives it severity 4. Checker one had not seen that. The joined list has two problems. The repair: offer a list of courts and move Delete to another page.

Why look alone first? In six projects, one checker saw about 35 percent of the known problems on average. Nielsen advises three to five checkers.

Severity runs from 0, no problem, to 4, catastrophe. Ask how often it happens, how bad it is and whether it comes back.

A list cannot tell you how real people read a word. So watch users too, including people who use a screen reader or large print. No fault found does not prove there is none.
