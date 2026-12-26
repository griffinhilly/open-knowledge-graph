---
id: working-backwards-strategy
title: Working Backwards
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: what-is-an-argument
    type: hard
  - id: direct-proof-introduction
    type: soft
  - id: if-then-statements
    type: soft
builds-toward:
  - proof-by-contradiction-introduction
  - invariants-and-monovariants-intro
tags: [problem-solving, strategy, reverse-reasoning, heuristic]
stage: abstract-reasoning
status: validated
---

# Working Backwards

## Core Idea
Working backward means starting at the known end and asking what came just before.
Undo each step with its opposite, the last step first.
If a number is doubled, then 5 is added, and 17 comes out, work 17 − 5 = 12.
Then 12 ÷ 2 = 6, and 6 × 2 + 5 = 17 checks it going forward.
The plan fits when the end is known and each step can be undone.

## How It's Best Learned
1. Think of a number, double it and add 5. Write down only the end.
2. Draw the steps as boxes with arrows. Below them, draw the arrows back with the opposite steps.
3. Go back from the end, undoing the last step first.
4. Check your answer by going forward.
5. Use it on time. You must be at school at 8:00. The way takes 25 minutes and breakfast 15. When must you get up?
6. Use it on halves. Half is spent, then 3 dollars, and 5 are left. So 5 + 3 = 8, and 8 × 2 = 16.

If you are stuck, ask only, “What was it just before?”

## Common Misconceptions
- “Double, then add 5: I halve first.” The last step comes off first, like shoes before socks.
- “Half spent, then 3 dollars, 5 left: 5 × 2 + 3.” First add back the 3 dollars, then double: 16.
- “To undo minus 9, I subtract 9.” Add 9 instead.
- “It came out, so I am done.” Go forward once to check.
- “It works for every problem.” You need a known end and steps that can be undone. A step such as times 0 cannot be undone.

## Questions

```yaml
- question: "You multiply a number by 3, then take away 4, and get 20. What was the number?"
  type: multiple-choice
  options: ["5", "7", "8", "24"]
  answer: 2
  explanation: "The last step was “minus 4”, so undo it first: 20 + 4 = 24. Then undo “times 3”: 24 ÷ 3 = 8. Check it going forward: 8 × 3 = 24, and 24 − 4 = 20. The answer 24 stops one step early."

- question: "To undo “divide by 2, then add 7”, you subtract 7, then multiply by 2."
  type: true-false
  answer: true
  explanation: "The last step is undone first, each with its opposite. Try it with 10: going forward gives 5, then 12. Going back gives 5, then 10."

- question: "Ina spends half of her money on a book, then 3 dollars on a pen. 5 dollars are left. How much did she have at first?"
  type: short-answer
  answer: "16 dollars"
  explanation: "Before the pen she had 5 + 3 = 8 dollars. That was the half left after the book, so she had 2 × 8 = 16. Check it: 16, then 8, then 5."
```

## Explainer

You must be at school at 8:00. When do you need to get up? You count back from the end: the way to school, then breakfast, then getting dressed.

This is **working backward**. You start at the end you know and ask what came just before. You undo each step with its opposite. Plus undoes minus, and minus undoes plus. Times undoes divide, and divide undoes times.

The order matters too. In the morning you put on socks, then shoes. At night the shoes come off first. So the last step is undone first.

Here is a worked example. Add 7 to a number, then double it. The result is 30. What was the number?

The last step was doubling, so undo it first:
30 ÷ 2 = 15
Then undo adding 7:
15 − 7 = 8
Now check forward:
8 + 7 = 15
15 × 2 = 30
The number was 8.

Why not take 7 from 30 first? The 7 was in the number before the doubling, so it was doubled too. You would take away too little.

Stories with parts work the same way. If half of something is spent, ask what was there just before that step. Half of what was left is not half of the start.

Some steps have limits. A square has two ways back: 7 and −7 both give 49. Times 0 wipes out the start, so nothing tells you where you came from.

Sometimes you do not know the end. Then this plan does not fit, and you try another one, such as listing in order.

Remember it like this: go back to find, go forward to check. The check takes a moment and shows you whether each step was undone in the right way. If the end does not come out, look at the last step you undid first.
