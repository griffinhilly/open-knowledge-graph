---
id: extending-patterns-logic
title: Extending Patterns
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: recognizing-patterns
  type: hard
- id: extending-and-creating-patterns
  type: soft
builds-toward:
- number-patterns-logic
- growing-patterns
tags:
- patterns
- prediction
- sequences
stage: concrete-operations
status: validated
---

# Extending Patterns

## Core Idea
To go on with a pattern, you need a start and a rule. The rule tells you what comes next, and what comes after that. Say you start at 7 and the rule is 'add 5'. You get 7, 12, 17, 22. You can also run the same rule backward to find what came before. Before 7 comes 2. A start alone can go on in more than one way. So when you show somebody your pattern, say your rule too, and they can go on with it just as you would.

## How It's Best Learned
1. Take a row and its rule: red, blue, blue comes again and again.
2. Go on for six more places. Say the rule at each one.
3. Stop in the middle of a part, such as red, blue, blue, red, blue. Go on from there: blue, then red.
4. Take a number row. Add 5: 7, 12, 17. Go on past 30.
5. Go backward by undoing the step. Before 7 comes 2.
6. Undo doubling by taking half.
7. Find the mistake. The rule is add 4: 3, 7, 11, 15, 18, 22. The first wrong one is 18. The steps after it are right again, but the numbers are not.
8. Sit back to back. Tell somebody your row with only the start, the rule and where to stop.
9. Take a short start, such as 5, 10, and go on in two ways. Add 5 gives 15. Double gives 20. So the rule has to be said.

Stuck? Write the step between each two numbers, or put a line after each part that comes again.

## Common Misconceptions
- You just repeat the last one: circle, square, square, square. Read the row aloud with a beat.
- You think every row stops after a whole part. Draw a line after each part and look at what is left over.
- The next one is right, so you think the rule is right. Test the rule on every place, and say it aloud.
- You take "before" to mean "next". Point to the empty place left of the row.
- You think only one way to go on is right. Look for a second rule that fits the start.
- After a slip you think the rest is right, because the steps are right. Go back to the first wrong place and work on from there.

## Questions

```yaml
- question: "Triangle, circle, circle comes again and again. The row so far: triangle, circle, circle, triangle, circle. What are the next two?"
  type: multiple-choice
  options:
    - "Triangle, circle"
    - "Circle, circle"
    - "Circle, triangle"
    - "Triangle, triangle"
  answer: 2
  explanation: "The part is not finished: it still needs one circle. Then a new part begins with a triangle."

- question: "The rule is add 5. The row starts 5, 10, 15. What is the 8th number?"
  type: multiple-choice
  options:
    - "35"
    - "38"
    - "40"
    - "45"
  answer: 2
  explanation: "The row is the count by fives, so the 8th number is 8 times 5: 40. Count on to check: 20, 25, 30, 35, 40."

- question: "The rule is add 3, and the row starts with 4. The number just before the 4 would be 7."
  type: true-false
  answer: false
  explanation: "7 comes after 4. To go backward, undo the step: 4 − 3 = 1."

- question: "A row starts 3, 6. Go on in two different ways and tell your two rules."
  type: short-answer
  answer: "One way: add 3: 9, 12, 15. Another way: double: 12, 24, 48. Other rules count too if they give 3 and 6 at the start."
  explanation: "A short start fits more than one rule. More numbers or the rule itself settle it."
```

## Explainer

To go on with a row you need two things: a start and a rule.

Some rows come again and again, like clap, snap, snap. Find the part that comes again and put a line after each one. A row may stop in the middle of a part: clap, snap, snap, clap, snap. What is due now? A snap, and then a clap.

Some rows are numbers that change by one step. With "add 3", the row 3, 6, 9, 12 goes on 15, 18, 21.

Sometimes you can jump ahead. In the count by threes, the 10th number is 10 times 3, which is 30. That works because the row starts with 3. If a row starts somewhere else, such as 5, 8, 11, look at the steps. The 10th number is 5 and nine steps of 3, which is 32.

You can also go backward. Undo the step. In the row 10, 8, 6 the rule is "take away 2", so before 10 stands 12.

A slip travels. Look at 'add 6': 2, 8, 14, 21, 27, 33. 14 and 6 make 20, so 21 is the first wrong one. After 21 each step is right, but each number is wrong. So look for the first wrong place.

A start does not settle the rule. The row 2, 4 can go on with 6 if you add 2. It can go on with 8 if you double. So say your rule.

Here is a test. Could somebody make your row from what you said, without looking at it? Then your rule is complete.

Try it: tell somebody a row on the phone.
