---
id: absolute-value
title: Absolute Value
domain: mathematics
course: prealgebra
prerequisites:
- id: integers-and-number-line
  type: hard
- id: comparing-and-ordering-integers
  type: soft
- id: opposites-and-additive-inverses
  type: soft
builds-toward:
- absolute-value-equations
- absolute-value-inequalities
tags:
- absolute-value
- integers
- distance
stage: abstract-reasoning
status: validated
---
# Absolute Value

## Core Idea
The absolute value of a number is its distance from zero on the number line.
You write it with two bars: |−5| = 5 and |5| = 5.
A distance is never negative.
If there is something to work out between the bars, do that first: |3 − 8| = |−5| = 5.

## How It's Best Learned
1. Draw a number line from −10 to 10. Count the steps from zero to −6, and then to 6. Write |−6| = 6 and |6| = 6.
2. Now try |3 − 8|. Work out the inside, which gives −5. Then ask how far −5 is from zero: 5.
3. Test the shortcut “drop every minus” on |3 − 8|. It gives 3 + 8 = 11, which is wrong. So it is no rule.
4. Use bars for the distance between two numbers. From −3 to 7 it is |−3 − 7| = 10. Count to check.
5. Turn it around: |7 − (−3)| = 10, the same.
6. Ask backward: which numbers have the absolute value 4? Both 4 and −4 do.

If you are stuck, put your finger on the number and walk to zero.

## Common Misconceptions
- “|3 − 8| is 3 + 8.” Work out the inside first: −5. Then take the distance: 5.
- “|−3| = −3.” A distance is never negative, so the answer is 3.
- “The absolute value is the opposite.” The value |6| is 6, not −6.
- “|x| = 4, so x is 4.” The number x can also be −4.
- “−|−6| is 6.” The minus in front of the bars stays, so it is −6.

## Questions

```yaml
- question: "What is |3 − 8|?"
  type: multiple-choice
  options:
    - "−5"
    - "5"
    - "11"
    - "−11"
  answer: 1
  explanation: "Inside the bars, 3 − 8 = −5, and −5 lies 5 steps from zero. Dropping the minus sign and adding gives 11. The answer −5 is the inside, not yet its distance."

- question: "If x = −6, what is |x + 2|?"
  type: multiple-choice
  options:
    - "8"
    - "−4"
    - "4"
    - "−8"
  answer: 2
  explanation: "Inside the bars, −6 + 2 = −4, which is 4 steps from zero. Making −6 positive before adding gives 8. The answer −4 is only the inside."

- question: "For any two real numbers a and b, |a − b| = |b − a|."
  type: true-false
  answer: true
  explanation: "Picture a walk on the number line. The way from a to b is as long as the way back. Take 3 and 8. You get |3 − 8| = |−5| = 5. You also get |8 − 3| = 5."

- question: "If x is a positive number, then |x − 15| = x − 15."
  type: true-false
  answer: false
  explanation: "This is true only when x is 15 or more. Try x = 4. Then you have 4 − 15 = −11. The absolute value of −11 is 11, not −11. What counts is the number between the bars, not x."

- question: "Why is 'just drop the negative sign' a dangerous shortcut for evaluating absolute value?"
  type: short-answer
  answer: "Dropping the minus sign works for a single number such as −5. In |3 − 8|, first work out 3 − 8 = −5. Then take the distance, which is 5. If you drop the minus inside, you get 3 + 8 or 38. Both are wrong."
  explanation: "Keep this order. First work out what stands between the bars. Then ask how far that number is from zero."
```

## Explainer

How far is it? When you ask that, the direction does not matter. A shop three blocks to the left is as far as one three blocks to the right.

The **absolute value** of a number is its distance from zero on the number line. You write it with two bars. So |−5| = 5, |5| = 5 and |0| = 0. A distance is never negative, so an absolute value is never negative either.

The bars also work like parentheses. You work out the inside first, and only then ask how far the result is from zero. For |3 − 8|, the inside is −5, and the distance is 5. The shortcut “drop the minus” would give 3 + 8 = 11. That is wrong.

Here is a worked example. A thermometer shows −3 degrees in the morning and 7 degrees at noon. How far apart are these two temperatures?

Subtract one from the other, then take the distance:
|−3 − 7| = |−10| = 10
Now subtract the other way around:
|7 − (−3)| = |10| = 10
Both ways give 10. You can check this on the line. From −3 there are 3 steps up to zero. Then there are 7 more steps up to 7. Together that makes 10 degrees.

This works for any two numbers. The expression |a − b| is the distance between a and b, whichever comes first.

You can also ask the question backward. Which numbers make |x| = 5 true? There are two: 5 and −5. They lie on opposite sides of zero. No number makes |x| = −5 true, because no distance is negative.

Mathematicians write the rule with letters. If x is zero or more, then |x| = x. If x is negative, then |x| = −x. That second line looks odd at first. Read −x as “the opposite of x”. When x = −5, you get −(−5) = 5, which is positive.
