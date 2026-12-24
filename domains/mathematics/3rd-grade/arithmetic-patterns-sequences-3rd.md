---
id: arithmetic-patterns-sequences-3rd
title: Arithmetic Patterns and Sequences
domain: mathematics
course: 3rd-grade
prerequisites:
- id: arithmetic-patterns-3rd
  type: soft
- id: odd-and-even-numbers-patterns-3rd
  type: soft
builds-toward:
- arithmetic-sequences
tags:
- patterns
- sequences
- arithmetic
stage: concrete-operations
status: validated
---
# Arithmetic Patterns and Sequences

## Core Idea
Arithmetic patterns follow a consistent rule. Skip counting (2, 4, 6, 8, ...) is an arithmetic sequence with a constant difference of 2. Identifying and extending patterns helps with multiplication, division, and algebraic thinking.

## How It's Best Learned
1. Write 5, 11, 17, 23. Write the size of each jump between the numbers: 6, 6, 6. The rule is: start at 5, add 6.
2. Go on with three more: 29, 35, 41.
3. Go down too: 20, 17, 14, 11. You take away 3 each time.
4. Find a missing number. The same number is added each time: 7, __, 15, 19. It is 11.
5. Make a row of six for someone else, with one wrong number in it. The wrong one is not the first or the last. It spoils two jumps.
6. Say a far number without writing them all. In 3, 8, 13, 18 there are nine jumps to the 10th: 3 + 9 × 5 = 48. Write them all to check.
7. Look at 1, 2, 4, 8. Not every row has equal jumps: this one doubles.

If you are stuck, write the jumps under the row, one by one, and check that all of them are the same.

## Common Misconceptions
- You look at one jump only. The row 2, 5, 9, 14 starts with a jump of 3, but then come 4 and 5. Write all the jumps.
- You count ten jumps to the 10th number. The first number needs none, so there are nine.
- You use only the times table. The 10th number in 3, 8, 13 is not 50. The row starts at 3, so it is 3 + 9 × 5 = 48.
- You double the 5th number to get the 10th. Twice 23 is 46, but the 10th is 48. Write the row to check.
- You say every row that goes down lands on 0. From 50 by 7s you stop at 1.

## Questions

```yaml
- question: "The same number is added each time. What is the next number in the sequence: 5, 11, 17, 23, ___?"
  type: multiple-choice
  options:
    - "27, because you add 4 each time"
    - "29, because you add 6 each time"
    - "30, because 23 + 7 = 30"
    - "28, because you add 5 each time"
  answer: 1
  explanation: "To find the rule, check the gap between consecutive terms: 11 − 5 = 6, 17 − 11 = 6, 23 − 17 = 6. The common difference is 6. The next term is 23 + 6 = 29. The wrong answers (4, 5, 7) come from only partially checking — perhaps eyeballing one pair of terms. Verifying the gap across multiple consecutive pairs is essential before trusting any rule."

- question: "A sequence starts at 3 and adds 5 each time: 3, 8, 13, 18, 23... A student wants to find the 50th term. Which approach is most efficient?"
  type: multiple-choice
  options:
    - "Continue the sequence one step at a time until the 50th term"
    - "Use multiplication: the 50th term = 3 + (49 × 5) = 248"
    - "The 50th term cannot be found without writing the whole sequence first"
    - "Multiply 50 × 5 = 250"
  answer: 1
  explanation: "From the 1st to the 50th term there are 49 jumps of 5: 49 × 5 = 245. Add the start: 3 + 245 = 248. Writing all 50 would work too, but takes long. 50 × 5 = 250 counts one jump too many and leaves out the start of 3. This connection to multiplication is the key — once you know the common difference, you can jump to any term without stepping through all the ones in between."

- question: "The sequence 4, 8, 12, 16, 20 gives the first five numbers of the multiplication table for 4."
  type: true-false
  answer: true
  explanation: "An arithmetic sequence starting at 4 with a common difference of 4 produces exactly the multiples of 4: 4×1=4, 4×2=8, 4×3=12, and so on. This connection means you can find any term in the sequence using multiplication instead of counting forward step by step. Recognizing sequences as multiplication in disguise makes them much faster to work with."

- question: "You can tell that a row of numbers is an arithmetic sequence by looking at just the first two terms."
  type: true-false
  answer: false
  explanation: "Checking only the first two terms gives you a candidate rule, but not a confirmed one. Two numbers always have some difference — that doesn't mean the difference is constant throughout the sequence. A sequence like 2, 5, 9, 14... has a gap of 3 between the first two terms but the gaps keep increasing (not arithmetic at all). Check every gap you can see. An arithmetic sequence has the same gap every time. The numbers you cannot see follow only if someone tells you the rule."

- question: "How does identifying the common difference in an arithmetic sequence connect to multiplication? Why is that connection useful?"
  type: short-answer
  answer: "The common difference tells you how much the sequence grows per step. Since every step adds the same amount, the total growth after n steps is n × (common difference) — multiplication. To find any term, multiply the number of steps taken by the common difference and add the starting value. This means you can calculate a distant term directly without listing every term in between."
  explanation: "This is one of the first glimpses of algebraic thinking in elementary math: the idea that you can find any value in a predictable pattern using a formula rather than counting up one step at a time. Patterns become powerful tools when you can jump to any point in them, not just march forward from the beginning."
```

## Explainer

You have already practiced skip counting — counting by 2s, 5s, 10s, and other numbers. An **arithmetic sequence** is exactly what skip counting produces: a list of numbers where you always add (or subtract) the same amount to get from one number to the next. That fixed amount is called the **common difference**. In 3, 6, 9, 12, ..., the common difference is 3. In 20, 17, 14, 11, ..., the rule is: take away 3 each time.

The first step in working with a sequence is finding the rule. Look at the gap between consecutive terms: 5, 11, 17, 23 — the gap is always 6. Once you know the common difference, you can extend the sequence confidently in either direction. To find the next term, add the common difference. To find the previous term, subtract it. The rule never changes — that is what makes it a pattern and not just a random list.

Patterns connect directly to multiplication. The sequence 4, 8, 12, 16, 20 is also the 4 times table. Recognizing this link means you can use multiplication facts to extend patterns quickly. Instead of hopping forward one step at a time, you can jump: the 6th term of "start at 4, add 4 each time" is just 4 × 6 = 24. This short way works because the row starts with its own jump. For 3, 8, 13, 18, add the start: the 6th term is 3 + 5 × 5 = 28.

A common mistake is to find the pattern between the first two terms and assume it holds throughout. Check every pair you can see. If the difference changes from pair to pair, the sequence is not arithmetic — it follows a different kind of rule (like doubling) that you will explore later.
