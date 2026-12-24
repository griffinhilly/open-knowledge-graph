---
id: password-security
title: Password Security
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: internet-safety-basics
  type: soft
builds-toward:
- online-account-management
tags:
- passwords
- authentication
- security
- credentials
stage: concrete-operations
status: validated
---

# Password Security

## Core Idea
A password is the primary credential protecting most online accounts, and weak or reused passwords are among the leading causes of account compromise. Strong passwords are long: at least 15 characters (NIST asks this of sites where a password is the only step, and the FTC says the same; CISA says 16). They are random, made by a program or from several words drawn by chance, and different for every account. A password manager makes, stores and fills them in, and you remember one strong password for it. Turn on a second step to sign in where it is offered. Where a site offers a passkey, use it: you unlock it with your device, and a false page cannot take it (UK NCSC).

## How It's Best Learned
Practice without real passwords. Draw four or five words by chance from a book and join them with dashes. Make a silly picture of them, write them again after two minutes, then tear the paper up. This is only practice. For a real one, let a password manager make it, or draw the words from a list of thousands. Never use a password that you saw in a lesson, a film or a comic, because guessing programs know them.

Then do the real ones, for your own accounts only. Start with email, because it can open the others. Then money, then the rest, a few at a time. For each, use a passkey if it is offered. If not, use a long password of its own, made and stored by a password manager or by the browser on your own device, and add a second step to sign in.

On a shared or library computer, do not save it, and sign out. Paper is fine if it lies in a safe place out of sight, not beside the device. A child does this with a grown-up at home, who may know the password; nobody else does. Nobody honest asks for your password or a code that was sent to you. If you gave one away, change the password at once on the real site and everywhere else you used it, and add a second step. A child first tells a grown-up, right away. It happens to clever people, and it is never too late to tell. If nobody listens, tell another grown-up.

If you are stuck because there are too many, do only email today.

## Common Misconceptions
- p@ssw0rd is strong because of the symbols. Programs try such swaps at once.
- A password must have capitals, numbers and symbols. Length and chance count more. NIST tells sites not to demand such mixes; add them where a site still does.
- Any long password is good. A song line, a row of keys or the same word three times is quickly found. Words must be drawn by chance.
- A password must be changed every few months. NIST tells sites not to ask for that. Change it at once if it may be stolen or was used in two places.
- Never write it down. A note in a safe place, out of sight, is far better than one weak password everywhere.
- The bank or a help desk may ask for my code. They never do; whoever asks is a cheat.

## Questions

```yaml
- question: "Which of these made-up passwords would be hardest for a guessing program?"
  type: multiple-choice
  options:
    - "P@ssw0rd123!"
    - "turnip-ladder-seven-foggy"
    - "twinkle-twinkle-little-star"
    - "MyD0gNameIsR3x!"
  answer: 1
  explanation: "The words in turnip-ladder-seven-foggy were drawn by chance, and there are very many ways to draw four words. The song line is longer, but it is known, and programs try known lines. Swaps such as 0 for o are tried at once. Never use a password that was printed in a lesson, also not this one."

- question: "Replacing letters with symbols — such as 'p@ssw0rd' instead of 'password' — significantly increases a password's security against automated attacks."
  type: true-false
  answer: false
  explanation: "Automated cracking tools (like Hashcat) include substitution rules as a standard step — they try p@ssw0rd, p4ssword, passw0rd, and thousands of similar variations automatically. These patterns are well-known and do not meaningfully increase the search space. Length and randomness are far more effective than substitution tricks."

- question: "Why is using the same password on multiple sites riskier than using a unique password for each?"
  type: short-answer
  answer: "If one site is breached and your password is exposed, attackers immediately try that same password on other popular sites (credential stuffing). A single reused password can compromise every account that shares it."
  explanation: "Credential stuffing attacks are automated and widespread — thieves let programs try leaked passwords on banks, email and social networks. Unique passwords contain the damage to the one compromised site."
```

## Explainer

**A password is the key to an account**, such as your email. Thieves try to steal it, guess it or trick you out of it.

**Thieves sometimes steal a website's whole list of passwords**, kept in a scrambled form. Then their programs make billions of guesses each second until some match. So use at least 15 characters, chosen by chance. A program can make them, or draw several words from a big list, such as turnip-ladder-seven-foggy. Never use one that was printed here. Songs and swaps such as @ for a are quickly guessed.

**Use a different password for every account.** Then one stolen password does not open the others. A password manager can make and keep them, and you remember one strong password for it. Your own device's browser can save them too. On a shared computer, do not save; sign out. Paper is all right in a safe place, out of sight and not beside the device.

**Add a second step to sign in** where you can, such as a code on a phone. The password manager needs one too. Use a passkey if offered. You unlock it with your device, and false pages cannot take it.

**Some tricks need no guessing.** A false page or a person may ask for your password or a code. Nobody honest does that. If you gave one away, tell a grown-up right away. It is not your fault that somebody tricked you; it happens to clever people. Change that password on the real site and everywhere else you used it. If nobody listens, tell another grown-up. A grown-up at home may know your password; nobody else does.
