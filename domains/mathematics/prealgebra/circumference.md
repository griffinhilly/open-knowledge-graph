---
id: circumference
title: Circumference of Circles
domain: mathematics
course: prealgebra
prerequisites:
  - id: decimal-place-value
    type: soft
  - id: ratios
    type: soft
builds-toward:
  - area-of-circles
  - arc-length
tags: [circumference, circles, pi, geometry]
stage: abstract-reasoning
status: validated
---

# Circumference of Circles

## Core Idea
The “circumference” is the distance around a circle. Divide it by the distance across through the center, the “diameter.” You get the same number for every circle: pi (π), about 3.14. So C = π × d, and since d is twice the radius r, also C = 2 × π × r. Pi has endless decimals without a repeating pattern, so 3.14 is close but not exact.

## How It's Best Learned
1. Wrap a strip of paper once around a can and mark it. Measure the strip and the distance across. Use things that are not hot and not made of glass.
2. Divide around by across. Do it with two more things. Expect results a little above 3.
3. Draw a circle with its radius and its diameter. Write down which one is given before you use a formula.
4. Work out C for a diameter of 10: it is exactly 10π, or about 31.4.
5. Go backward. The way around is 62.8, so the way across is about 62.8 ÷ 3.14 = 20.

Say which answer you want: an exact one keeps π, and an estimate uses 3.14 or the π key. If you are stuck, estimate first: three times across and a bit more.

## Common Misconceptions
- “Radius 6, so C = 6π.” The formula with d needs the diameter, which is 12. So C = 12π.
- “C = π × r².” That is the area. Around the circle nothing is squared, and the unit is cm, not square cm.
- “Pi is 3.14.” That is rounded from 3.14159... The fraction 22/7 is close too, and not exact.
- “A larger circle has a larger pi.” Around and across grow together.
- “Twice the radius gives four times the circumference.” It gives twice. It is the area that gets four times as large.

## Questions

```yaml
- question: "Omar wants the circumference of a circle with radius 6 cm. He writes C = π × 6 = 6π. What should he have written?"
  type: multiple-choice
  options:
    - "6π is right"
    - "12π"
    - "36π"
    - "3π"
  answer: 1
  explanation: "C = π × d, and d = 2 × 6 = 12, so C = 12π. Writing 6π puts the radius in the place of the diameter. 36π is the number for the area. 3π halves where the radius has to be doubled."

- question: "You measure the circumference and diameter of three circular objects: a coin, a dinner plate, and a bicycle wheel. You then compute C ÷ d for each. What should you find?"
  type: multiple-choice
  options:
    - "A larger ratio for a larger object, since its circle is larger"
    - "About 3.14 for each, since the ratio is the same for all circles"
    - "A ratio that is equal to the radius of each of the three circles"
    - "Exactly 3.14 for each, because pi is exactly the number 3.14"
  answer: 1
  explanation: "Pi is the ratio C ÷ d, and it is the same for every circle, large or small. It is a fact about circles, not something people agreed on. 3.14 is only an approximation: the decimals of π never end and never repeat."

- question: "The ratio of circumference to diameter is the same for every circle, regardless of its size."
  type: true-false
  answer: true
  explanation: "A larger circle is an enlarged copy of a smaller one. Around and across grow by the same factor, so their ratio stays. That ratio is π, about 3.14. You can test it with a can and a plate."

- question: "The circumference of a circle with radius 5 cm is 5π cm."
  type: true-false
  answer: false
  explanation: "The radius is 5 cm, so the diameter is 10 cm and the circumference is 10π cm. Whoever writes 5π has put the radius in the place of the diameter."

- question: "Why do C = π × d and C = 2 × π × r always give the same result?"
  type: short-answer
  answer: "The diameter is twice the radius, d = 2 × r. Put 2 × r in the place of d, and π × d becomes π × 2 × r."
  explanation: "It is one rule written in two ways. Use the one that fits the length you know. With radius 5 and diameter 10, both give 10π."
```

## Explainer

Picture a round pond. You can walk around it, or walk straight across. How much longer is the way around? A little more than three times.

Measure a can, a plate or a wheel. Divide the distance around by the distance across. You always get about 3.14. That number is called “pi,” written π. You can test this yourself with a strip of paper. Wrap it once around the can and mark it. Then see how often the distance across fits into it. It fits three times, with a little left over.

Why is it always the same? A larger circle is an enlarged copy of a smaller one. The way around and the way across are enlarged by the same factor, so their ratio does not move.

The distance around is the “circumference,” C. The distance across through the center is the “diameter,” d. So:

C = π × d

The “radius,” r, goes from the center to the edge. It is half of the diameter. So also:

C = 2 × π × r

An answer such as 10π is exact. The number 31.4 is rounded, because pi is 3.14159... without end. Say which one you give.

Worked example. A bicycle wheel has a radius of 35 cm. How far does it go in one turn, and how many turns make 1 kilometer?

The diameter is:

2 × 35 = 70 cm

One turn lays the whole rim on the ground, so the wheel goes exactly 70π cm. With 3.14 that is about:

3.14 × 70 = 219.8 cm

That is about 2.2 meters. A kilometer is 1,000 meters:

1,000 ÷ 2.198 is about 455

So the wheel turns about 455 times. Check the first step with a rough number: 3 × 70 = 210, which is close to 219.8.

You can also work backward. A tree trunk measures 94.2 cm around. It is about this thick:

94.2 ÷ 3.14 = 30 cm

Do not mix this up with the area of a circle, π × r × r. The area counts the squares inside. The circumference is a length, like a string laid around the edge. So its unit is cm or m, never square cm.
