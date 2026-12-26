---
id: geometric-transformations-translations
title: "Geometric Transformations: Translations"
domain: mathematics
course: geometry
prerequisites:
  - id: coordinate-plane-intro
    type: hard
builds-toward:
  - reflections
  - dilations
  - coordinate-geometry-proofs
tags: [transformations, translations, rigid-motions, vectors]
stage: abstract-reasoning
status: validated
---

# Geometric Transformations: Translations

## Core Idea
A “translation” is a slide: every point of a shape moves the same way and the same distance. You write it with two numbers, (a, b), which mean a to the right and b up. Negative numbers mean left and down. So the point (x, y) lands on (x + a, y + b). Lengths and angles stay, so the image is “congruent” to the first shape, with the same size and form.

## How It's Best Learned
1. Draw axes on squared paper and a triangle with corners (1, 1), (4, 1) and (1, 3).
2. Slide it by (−5, 2). Take 5 from each x and add 2 to each y:
(−4, 3), (−1, 3), (−4, 5)
Draw the image.
3. Trace the first triangle and slide the tracing on top of the image. It must fit without turning.
4. Go backward. Which slide takes (−4, 3) to (1, 1)? It is 5 right and 2 down.
5. Do two slides in a row. Then find the single slide that does the same.

Read the scale on the axes before you count boxes. If you are stuck, follow one corner only: right or left first, then up or down.

## Common Misconceptions
- “(−5, 4) means go to the point (−5, 4).” It means go 5 left and 4 up from where you are.
- “Sliding makes a shape larger or smaller.” All points move the same way, so distances stay.
- “The gap between the two shapes is the slide.” Measure from a corner to its own image.
- “x − 4 has a minus, so the shape is flipped.” It only goes left. It takes −x to flip.
- “One box is always one step.” Read the numbers on the axes first.

## Questions

```yaml
- question: "Point A(3, −2) is slid by (−5, 4). Where is its image A′?"
  type: multiple-choice
  options:
    - "(8, −6)"
    - "(−2, 2)"
    - "(7, −7)"
    - "(−15, −8)"
  answer: 1
  explanation: "3 − 5 = −2 and −2 + 4 = 2, so A′ is (−2, 2). (8, −6) goes the wrong way. (7, −7) adds the numbers in the wrong places. (−15, −8) multiplies."

- question: "A triangle with side lengths 3, 4, and 5 is translated 20 units to the left. What are the side lengths of the image?"
  type: multiple-choice
  options:
    - "3, 4, and 5, since a slide keeps every distance"
    - "23, 24, and 25, since 20 is added to each side"
    - "−17, −16, and −15, since left means subtract"
    - "It depends on the way the triangle is turned"
  answer: 0
  explanation: "A slide moves every point the same way, so all distances stay. The sides are unchanged, however far the shape moves. The numbers of the slide change the position, not the size or form."

- question: "A slide of (3, −1) followed by a slide of (−7, 4) is the same as the single slide (−4, 3)."
  type: true-false
  answer: true
  explanation: "Add the first numbers, 3 − 7 = −4, and the second numbers, −1 + 4 = 3. Every point gets the same numbers added, in either order."

- question: "Sliding a shape can change the direction around it: a triangle named clockwise may become counterclockwise."
  type: true-false
  answer: false
  explanation: "Every point moves the same way and the same distance, so nothing is flipped or turned. Clockwise stays clockwise. A reflection is what turns the direction around."

- question: "Explain why a translation keeps every distance, and what this tells you about a shape and its image."
  type: short-answer
  answer: "A translation by (a, b) moves every point (x, y) to (x + a, y + b). Two points get the same numbers added, so the differences between them stay, and so does their distance. The angles stay too. The image is congruent to the first shape: same size and form, in another place."
  explanation: "A move that keeps every distance is called an “isometry.” So to show that two shapes are congruent, you can show that a slide takes one to the other. A move that changes size does not keep distances."
```

## Explainer

Push a book across a table without turning it. Every corner goes the same way and the same distance. In geometry such a slide is called a “translation.”

Two numbers say it all. In (a, b), a tells you right or left, and b tells you up or down. In words: go a to the right and b up, where negative numbers mean left and down. As a rule:

(x, y) → (x + a, y + b)

A positive a means right, and a positive b means up. Say the move in words first, then write the rule. The shape you start with is moved to a new place. The result is called the “image,” and its corners are marked A′, B′, C′.

Worked example. A triangle has the corners A(2, 5), B(6, 5) and C(2, 2). Slide it by (−3, 4), which means 3 left and 4 up.

For A:

2 − 3 = −1 and 5 + 4 = 9, so A′(−1, 9)

Do the same for the other corners:

B′(3, 9)

C′(−1, 6)

Check two sides. AB is 4 long. A′B′ goes from −1 to 3, which is 4 long too. AC is 3 long. A′C′ goes from 6 to 9, which is 3 long.

Why do lengths stay? Both ends of a side get the same number added. So the difference between them is the same as before.

What stays and what changes? Lengths, angles and area stay. So does the direction in which you read A, B, C around the shape. Only the place changes.

If you know a point and its image, you can find the slide: image minus start. From (2, 5) to (−1, 9):

−1 − 2 = −3

9 − 5 = 4

So the slide is (−3, 4).

Two slides in a row make one slide: add their numbers. To get back, turn both signs. The way back from (−3, 4) is (3, −4).

A mirror or a turn moves different points in different ways. Then it is not a slide. Check by following two corners: in a slide they travel along parallel paths of equal length, or along one line.
