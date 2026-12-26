---
id: hexadecimal-number-system
title: Hexadecimal Number System
domain: computer-science
course: computer-architecture
prerequisites:
- id: place-value-whole-numbers
  type: soft
builds-toward:
- memory-organization
- assembly-language-basics
tags:
- hexadecimal
- number-systems
- representation
stage: abstract-reasoning
status: validated
---

# Hexadecimal Number System

## Core Idea
Hex is a number system with sixteen digits: 0 to 9, then A to F for 10 to 15. Its places are worth 1, 16 and 256, so 2F is 2 × 16 + 15 = 47. One hex digit stands for exactly four bits. That makes hex a short way to write long rows of bits, for example in color codes.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Write the sixteen digits in a row, with their values 0 to 15 under them.
2. Count on in hex from 8 to 14: 8, 9, A, B and so on to F, then 10, 11 and up to 14. In decimal that is 8 to 20.
3. Write the four bits for each digit. You need only the places 8, 4, 2 and 1.
4. Turn two-digit hex numbers into decimal: 16 times the left digit, plus the right digit.
5. Go back the other way. How many sixteens fit, and what is left?
6. Translate eight bits in two groups of four.
7. Look at a color code such as #FF8800 and read it in pairs.

If you are stuck, ask first which place, then which digit.

## Common Misconceptions
- “10 is always ten.” In hex it is sixteen. That is why people write 0x10.
- “A is 11.” In hex, 9 is followed by A, so A is 10 and F is 15.
- “The computer works in hex.” It works in bits, and hex is for the people who read them.
- “Bits are grouped from the left.” Group them from the right, or 11 0101 turns into another number.
- “Hex numbers are larger because of the letters.” F is only 15. The place counts, as always.

## Questions

```yaml
- question: "A byte is 1011 0011 in binary, 179 in decimal and B3 in hex. Why do programmers like B3?"
  type: multiple-choice
  options:
    - "A computer adds faster in hex than in binary"
    - "Each hex digit shows four of the bits directly"
    - "Hex holds a lot more information than the bits do"
    - "Decimal numbers cannot stand for a full byte"
  answer: 1
  explanation: "B is 1011 and 3 is 0011, so the bits can be read off. The value is the same in all three. The machine works with the bits."

- question: "What is FF in decimal?"
  type: multiple-choice
  options:
    - "30"
    - "165"
    - "256"
    - "255"
  answer: 3
  explanation: "15 × 16 + 15 = 255. 30 adds the digits. 165 counts the left digit as tens. 256 is one more, and is written 100."

- question: "A computer changes its bits into hex before it adds them."
  type: true-false
  answer: false
  explanation: "It adds the bits. Hex is a way for people to write and read them."

- question: "Every hex number with two digits can be written with eight bits."
  type: true-false
  answer: true
  explanation: "Each digit takes four bits, and 2 × 4 = 8. The largest is FF = 1111 1111."

- question: "Why can you translate a hex number into bits digit by digit, but not a decimal number?"
  type: short-answer
  answer: "Four bits make 2 × 2 × 2 × 2 = 16 patterns, exactly as many as there are hex digits. Ten is not a power of two, so a decimal digit does not fit a fixed group of bits."
  explanation: "Try it: 12 in decimal is 1100. It is not the bits for 1 followed by the bits for 2."
```

## Explainer

Look at the bits `11010110`. They are hard to read and hard to copy. People wanted something shorter that still keeps the bits. Hex, short for hexadecimal, does that.

Hex has sixteen digits, because four bits make sixteen different patterns. After 0 to 9 come six letters.

| Hex digit | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Value | 10 | 11 | 12 | 13 | 14 | 15 |

The places are worth 1, 16 and 256, from right to left. So `1A` means one sixteen and ten ones: 16 + 10 = 26.

Now follow one number from start to end. Take these eight bits:

```
11010110
```

First, split them into groups of four:

```
1101 0110
```

In the group `1101`, the ones stand at 8, 4 and 1. That makes 8 + 4 + 1 = 13, which is `D`. The group `0110` is 4 + 2 = 6. So the hex number is `D6`.

Turn it into decimal: 13 × 16 + 6 = 214. Check with the bits: 128 + 64 + 16 + 4 + 2 = 214. Both ways agree.

Always group from the right. If you have only six bits, such as `110101`, fill up at the left:

```
0011 0101
```

That is `35`.

You meet hex in color codes. They give two digits each to red, green and blue. The code `#FF8800` means 255, 136 and 0, which is an orange.

Without a sign, `10` could be ten or sixteen. So many programs put `0x` in front of a hex number. `0x1A` is hex for 26.

Why not use decimal for this job? Ten is not a power of two. So no fixed group of bits belongs to one decimal digit.

The machine itself holds only the bits. Hex is for the people who read and write them.

Try it on paper. Write the sixteen digits with their values in a row. Then make up eight bits, group them and name the two digits. Check your answer by adding the places of the bits.
