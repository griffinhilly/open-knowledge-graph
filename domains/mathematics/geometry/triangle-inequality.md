---
id: triangle-inequality
title: Triangle Inequality Theorem
domain: mathematics
course: geometry
prerequisites:
- id: segment-and-distance
  type: hard
- id: triangle-angle-sum
  type: soft
- id: exterior-angle-theorem
  type: soft
builds-toward:
- similar-triangles-aa
tags:
- triangles
- inequality
- side-lengths
stage: abstract-reasoning
status: validated
---
# Triangle Inequality Theorem

## Core Idea
In every triangle each side is shorter than the other two together. This is the **triangle inequality**.
So three lengths make a triangle only when the two shorter ones together are longer than the longest.
3, 4, 6 works, but 2, 3, 6 does not, because 2 + 3 is only 5.
A sum equal to the longest, as in 4, 5, 9, gives a flat line.

## How It's Best Learned
1. Cut strips of 3, 4, 6, 7 and 8 cm.
2. Try 3, 4, 6: it closes. Try 3, 4, 8: it does not. Try 3, 4, 7: it falls flat.
3. Each time, compare the sum of the two shorter ones with the longest.
4. Keep 5 and 8, and look for the third side. It is more than 3 and less than 13.
5. Check with numbers: 4 and 12 work, but 3 and 13 do not.
6. Sort the lengths first. Then one check is enough.

If you are stuck, ask which is the longest, and whether the other two can bridge it.

## Common Misconceptions
- “2, 3, 6 works, since 3 + 6 is more than 2.” Check the two shorter ones: 2 + 3 is less than 6.
- “4, 5, 9 is a very thin triangle.” It is flat, so it is no triangle.
- “With 5 and 8 the third can be anything under 13.” It must also be more than 3.
- “The largest angle touches the longest side.” It lies across from it.

## Questions

```yaml
- question: "Which three lengths make a triangle?"
  type: multiple-choice
  options:
    - "2, 3 and 6"
    - "5, 5 and 10"
    - "4, 6 and 9"
    - "1, 7 and 9"
  answer: 2
  explanation: "4 + 6 = 10 is more than 9. The sums 2 + 3 and 1 + 7 are too short, and 5 + 5 = 10 is flat."

- question: "Two sides of a triangle are 5 and 8. Which numbers can the third side be?"
  type: multiple-choice
  options:
    - "more than 5 and less than 8"
    - "more than 3 and less than 13"
    - "more than 0 and less than 13"
    - "at least 3 and at most 13"
  answer: 1
  explanation: "The ends are the difference and the sum. They are left out, because there the triangle is flat."

- question: "The lengths 4, 5 and 9 make a triangle."
  type: true-false
  answer: false
  explanation: "4 + 5 is exactly 9, so the strips lie flat on one line."

- question: "In a triangle ABC, going from A over B to C is longer than going straight to C."
  type: true-false
  answer: true
  explanation: "That is the triangle inequality. Only when B lies on the segment AC are both equal, and then there is no triangle."

- question: "The sides are 2, 3 and 6. A friend says it is a triangle, since 3 + 6 is more than 2. What do you answer?"
  type: short-answer
  answer: "Check the two shorter sides against the longest: 2 + 3 = 5 is less than 6, so it cannot close."
  explanation: "A sum with the longest side in it always works, so it tells nothing."
```

## Explainer

You want to cross a square lawn from one corner to the other. You can walk straight, or go along two edges. The straight way is shorter. That is true in every triangle, and it gives a rule.

Each side of a triangle is shorter than the other two together. This is the **triangle inequality**.

To test three lengths, sort them first. You only need one check: add the two shorter ones and compare with the longest. The other two checks always work, because the longest side plus anything is already more than the third.

Here is a worked example. Two sides are 7 and 12. Which lengths can the third side, x, have?

It must be shorter than the other two together:
x < 19
The side of 12 must also be shorter than 7 and x together:
12 < 7 + x
So:
x > 5
The third side lies between 5 and 19, with both ends left out.
Check with 6: 6 + 7 = 13 is more than 12, so it closes.
Check with 5: 5 + 7 = 12 is not more than 12.

What happens at 5? The two short strips lie along the long one. They reach its far end with no room to rise, so there is no triangle, just a flat line.

Sides and angles go together too. The longest side lies across from the largest angle, and the shortest side across from the smallest.

The rule also works for any three points A, B and C. The way AB + BC is at least AC. The two are equal only when B lies on the segment AC.

Another check: with sides 7 and 7, the third side lies between 0 and 14. With sides 3 and 10, it lies between 7 and 13. The difference and the sum always give the ends.
