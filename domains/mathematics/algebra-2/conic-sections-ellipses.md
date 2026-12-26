---
id: conic-sections-ellipses
title: 'Conic Sections: Ellipses'
domain: mathematics
course: algebra-2
prerequisites:
- id: conic-sections-circles
  type: hard
- id: conic-sections-parabolas
  type: soft
builds-toward:
- conic-sections-hyperbolas
- conic-sections-overview
tags:
- conics
- ellipses
- foci
- major-axis
- minor-axis
stage: abstract-reasoning
status: validated
---
# Conic Sections: Ellipses

## Core Idea
Take two fixed points. An ellipse is made of all points whose two distances to them add up to the same number. The two points are called foci, and one of them is a focus.

The equation x²/25 + y²/9 = 1 is an ellipse around (0, 0). It goes 5 to each side and 3 up and down. The letter a stands for the larger half, whether it belongs to x or to y. The foci lie on the long axis, at distance c from the center, where c² = a² − b².

## How It's Best Learned
1. Draw an ellipse with a string. Tape its ends down 16 cm apart, with 20 cm of string between them.
2. Measure it. It is 20 cm long and 12 cm wide, so a = 10, b = 6 and c = 8.
3. Take an equation such as x²/25 + y²/9 = 1. The roots 5 and 3 give the four ends. Join them with a smooth curve.
4. Find the larger number below. It shows the long direction.
5. Find the foci with c² = a² − b². Here 25 − 9 = 16, so c = 4.
6. Test a point by putting it in. A result of 1 is on the curve, below 1 is inside, and above 1 is outside.

If you are stuck, draw the right triangle from the top of the short axis to a focus.

## Common Misconceptions
- “a is the number under x².” The number a² is the larger one, wherever it stands.
- “c² = a² + b².” The foci lie inside, so c is less than a: c² = a² − b².
- “The foci are the ends of the long axis.” They lie between the center and the ends.
- “x²/25 + y²/9 = 1 goes 25 to each side.” Take the root of 25, which is 5.
- “An ellipse and a circle have nothing in common.” A circle is the ellipse with a = b.

## Questions

```yaml
- question: "Which way does the long axis of (x − 1)²/9 + (y + 2)²/25 = 1 go?"
  type: multiple-choice
  options:
    - "left and right, 6 long"
    - "left and right, 10 long"
    - "up and down, 6 long"
    - "up and down, 10 long"
  answer: 3
  explanation: "The number 25 is larger than 9 and stands under the y-part. So a = 5, and the long axis is 10 long. The number 6 is the length of the short axis."

- question: "An ellipse has a = 5 and b = 3. How far are the foci from the center?"
  type: multiple-choice
  options:
    - "√34"
    - "4"
    - "8"
    - "2"
  answer: 1
  explanation: "Here c² = 25 − 9 = 16. The number √34 comes from adding, and it would put the foci outside the ellipse. The numbers 2 and 8 use 5 and 3 without squares."

- question: "In a circle, seen as an ellipse, both foci lie in the center."
  type: true-false
  answer: true
  explanation: "When a = b, you get c² = 0, so c = 0."

- question: "The foci of an ellipse are the two ends of the long axis."
  type: true-false
  answer: false
  explanation: "The ends are a away from the center. The foci are only c away, and c is less than a."

- question: "Why is c² = a² − b² for an ellipse? Use the end of the short axis."
  type: short-answer
  answer: "From the end of the short axis both foci are equally far away. The two distances add up to 2a, so each is a. The right triangle has the short sides b and c and the longest side a, so a² = b² + c²."
  explanation: "With a = 5 and b = 3, you get 25 = 9 + 16, so c = 4."
```

## Explainer

Tape the two ends of a string to a sheet of paper. Put the tape 8 cm apart, with 10 cm of string between. Pull the string tight with a pencil and go all the way around.

The string never changes its length. So the distances from your pencil to the two taped points always add up to 10 cm.

That is what an **ellipse** is: all points whose distances to two fixed points have the same sum. The two fixed points are the **foci**. One of them is a focus.

In the direction of the foci, the curve goes 5 cm to each side of the center. That is half of the string. This half is called a, and the whole **long axis** is 2a = 10.

Now hold the pencil at the top. The string makes two equal sides of 5. Each focus is 4 from the center, a distance called c. So there is a right triangle with 5² = 4² + b². That gives b = 3, half of the **short axis**.

The rule is a² = b² + c². The equation of this ellipse is

x²/25 + y²/9 = 1

**Reading an equation.** Take the roots of the two numbers below. The larger one is a, and it shows the long direction. Parts such as (x − 1) move the center, as with circles.

**One example from start to end.** Read x²/36 + y²/100 = 1.

The roots are 6 and 10. So a = 10, and the long axis goes up and down. Then b = 6. Next, c² = 100 − 36 = 64, so c = 8. The foci are (0, 8) and (0, −8).

Check with the point (6, 0), an end of the short axis. Its distance to each focus is √(36 + 64) = 10. Together that is 20, which is 2a.

If a = b, both foci sit in the center, and you have a circle. The path of the Earth is an ellipse that is almost a circle, with the sun at one focus.
