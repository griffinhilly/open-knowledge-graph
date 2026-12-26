---
id: binary-number-system
title: Binary Number System
domain: computer-science
course: computer-architecture
prerequisites:
- id: place-value-whole-numbers
  type: soft
- id: number-base-conversion-operations
  type: soft
builds-toward:
- hexadecimal-number-system
- binary-arithmetic
- twos-complement
tags:
- binary
- number-systems
- representation
stage: abstract-reasoning
status: validated
---

# Binary Number System

## Core Idea
You count with ten digits, but binary has only two, 0 and 1. Each place is worth two times the place to its right: 1, 2, 4, 8, 16. So 1011 means 8 + 2 + 1 = 11. A binary digit is called a bit. Computers store bits because a circuit can tell two states apart with few mistakes.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Write 16, 8, 4, 2, 1 at the top of a page.
2. Read a number. Put one such as 10110 under them and add the places that have a 1. You get 22.
3. Write a number. Take 19. Does 16 fit? Yes, and 3 is left. 8 and 4 do not fit, but 2 and 1 do: 10011.
4. Count from 0 to 15 in binary and look at each column. The last one changes every time, the next every second time.
5. Check the other way. Halve 19 again and again, and keep the remainders 1, 1, 0, 0, 1. Read them from last to first.
6. Look for rules. What does a 0 at the right end do, and why?

If you are stuck, go back to 253 = 200 + 50 + 3. It is the same idea with tens.

## Common Misconceptions
- “More ones make a larger number.” 1000 is 8, and 111 is only 7. The place decides.
- “The first digit on the left is worth 1.” The place at the right end is worth 1, as in our own numbers.
- “101 is one hundred and one.” In binary it is five. Say “one, zero, one”.
- “A 0 may be left out.” Only at the left end. 101 is 5, but 11 is 3.
- “Binary is only for computers.” It is a full number system, and you can add, multiply and compare in it.

## Questions

```yaml
- question: "What is the binary number 1101 in decimal?"
  type: multiple-choice
  options:
    - "3"
    - "11"
    - "13"
    - "1,101"
  answer: 2
  explanation: "The ones stand at 8, 4 and 1, and 8 + 4 + 1 = 13. 3 counts the ones. 11 reads the digits from the wrong end. 1,101 reads them as decimal digits."

- question: "Every binary number that ends in 1 is odd."
  type: true-false
  answer: true
  explanation: "All other places are worth an even number: 2, 4, 8 and so on. Only the last place can add a single 1."

- question: "Why do computers store bits and not decimal digits?"
  type: short-answer
  answer: "A circuit has to tell only two states apart, such as low and high voltage. Small disturbances then do no harm. Ten states would lie close together and be mixed up more often."
  explanation: "Ten states are possible, and some memory chips do use more than two levels in a cell. Two states are simply the most reliable and the simplest to build with."
```

## Explainer

Start with a number you know:

```
253 = 2 × 100 + 5 × 10 + 3 × 1
```

Each place is worth ten times the place to its right, because we have ten digits.

Binary has only two digits, 0 and 1. So each place is worth two times the place to its right: 1, 2, 4, 8, 16, 32. A binary digit is called a bit.

To read `10110`, add the places that have a 1: 16 + 4 + 2 = 22.

Now follow the way back, from 22 to bits, from start to end. Does 16 fit? Yes, and 6 is left. Does 8 fit? No. Does 4 fit? Yes, and 2 is left. Does 2 fit? Yes, and 0 is left. Does 1 fit? No. Write 1 for yes and 0 for no:

```
10110
```

Check it: 16 + 4 + 2 gives 22 back.

A second way is to halve again and again and keep the remainders:

```
22 ÷ 2 = 11 remainder 0
11 ÷ 2 = 5 remainder 1
5 ÷ 2 = 2 remainder 1
2 ÷ 2 = 1 remainder 0
1 ÷ 2 = 0 remainder 1
```

Read the remainders from last to first: `10110`.

Some rules always hold. A number that ends in 1 is odd, because every other place is worth an even number. A 0 put on at the right end doubles the number, because each 1 moves up one place. A 0 at the left changes nothing, because it adds nothing.

Each bit doubles the number of patterns. So 4 bits make 2 × 2 × 2 × 2 = 16 patterns, for the numbers 0 to 15.

Adding works as you know it. In decimal, 9 + 1 = 10, because the place is full and you carry. In binary, 1 + 1 = 10 for the same reason.

Why do computers use this? A circuit can tell a low voltage from a high one reliably. So text, pictures and sound are all stored as long rows of bits.
