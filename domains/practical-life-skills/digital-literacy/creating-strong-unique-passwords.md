---
id: creating-strong-unique-passwords
title: Creating Strong and Unique Passwords
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: password-security
  type: hard
- id: account-creation-security
  type: soft
builds-toward:
- password-management-and-accounts
- enabling-and-using-two-factor-authentication
tags:
- security
- passwords
- account-protection
stage: abstract-reasoning
status: validated
---

# Creating Strong and Unique Passwords

## Core Idea
A strong password is long, random and unique. Long means at least 15 characters, and random means drawn by chance, not thought up. Unique means used for one account only. Swapped signs, such as @ for a, do not help, as every guessing program knows them. A password manager can make your passwords and remember them for you.

## How It's Best Learned
1. On paper, look at made-up passwords such as “P@ssw0rd!” and “Rex2013”. Say which pattern each follows.
2. Write ten words on slips and draw three. That shows what chance does. Ten words are far too few for a real password.
3. Count: 10 × 10 × 10 = 1,000 possibilities. A fourth word makes 10,000.
4. Tear the paper up. Never use a practice word.
5. For a real account, let the password manager draw 16 characters or more.
6. For the few you must remember, use five or more words drawn by chance from a long word list.

Never type a real password into a page that promises to test it.

Stuck? Ask: did a person think this up, or did chance?

## Common Misconceptions
- “Swapping a for @ makes it strong.” Every guessing program knows the swaps.
- “One very strong password is enough for all sites.” One leak then opens all.
- “A new password each month is safer.” People then only count up. Change it when somebody else may know it.
- You think words that belong together are easy and safe. Belonging together is a pattern.

## Questions

```yaml
- question: "Why does “P@ssw0rd!” fall quickly, although it has a capital, a digit and a symbol?"
  type: multiple-choice
  options:
    - "It has no space in it"
    - "It is a known word with known swaps"
    - "The capital stands at the start"
    - "It has one symbol too many for most sites"
  answer: 1
  explanation: "Guessing programs try the swaps @ for a and 0 for o on every common word."

- question: "Kim uses one strong password of 20 characters for mail and for a small forum. The forum is robbed. What is the danger for the mail?"
  type: multiple-choice
  options:
    - "None, because 20 characters cannot be guessed"
    - "Thieves try the stolen password on the mail"
    - "Only if the mail company is robbed too"
    - "Little, since mail firms block every reused password"
  answer: 1
  explanation: "The thieves need not guess, because they have the password. This is called credential stuffing. Only a password of its own protects the mail."

- question: "“correct horse battery staple” is a good password, as it has four words and 28 characters."
  type: true-false
  answer: false
  explanation: "The idea is good, but this phrase became famous as an example, and programs try it. Draw your own words by chance."

- question: "Four words drawn from a list of 2,000 are stronger than eight characters drawn by chance from 95 signs."
  type: true-false
  answer: false
  explanation: "2,000 × 2,000 × 2,000 × 2,000 is 16 trillion. Eight random signs give about 6,600 trillion. With five or more words from a list of thousands, the words win, and you can remember them."

- question: "Kim has one excellent password for everything. A small forum is robbed. Tell what happens next, without anybody guessing."
  type: short-answer
  answer: "The thieves have the password already. Programs try it with Kim’s address at the mail, the shop and the bank. It opens every door where Kim used it."
  explanation: "This is called credential stuffing. Only a different password for each account stops it."
```

## Explainer

Nobody sits there guessing your password. A program does it, with millions of tries and more, and it begins with what people like. It tries common words, swaps such as @ for a, names, years, song lines and rows on the keyboard.

So three things count: long, random and unique.

**Long** means at least 15 characters. The US agency CISA says 16 or more.

**Random** means drawn by chance. Chance has no favorites, so let a password manager, a program that stores passwords, do the drawing.

**Worked example.** A passphrase is a password made of several words. How many are possible?

1. From a list of 10 words, one drawn word gives 10.
2. Two words give 10 × 10 = 100.
3. Three words give 1,000.
4. A real list has 7,776 words. Five drawn words give about 28 million million million.
5. Compare: 8 random signs from 95 give about 6,600 million million. So five words win, and you can remember them.
6. This works only if chance draws them. “sun-beach-sand-sea” is a thought, not a draw.

**Unique** means one account, one password. If one site is robbed, thieves try the stolen password elsewhere. They need not guess.

Some sites still ask for a capital, a digit and a symbol. The manager can add them, but they do not replace length. Do not change passwords by the calendar. Change one at once when it may be known to others.

Never use an example from a page or a book, also not one from this page. You need to remember only a few passwords. The manager keeps the rest.
