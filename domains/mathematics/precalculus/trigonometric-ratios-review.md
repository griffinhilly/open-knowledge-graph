---
id: trigonometric-ratios-review
title: Trigonometric Ratios Review
domain: mathematics
course: precalculus
prerequisites:
- id: right-triangle-trigonometry-intro
  type: hard
- id: sine-cosine-tangent-ratios
  type: hard
- id: special-right-triangles-30-60-90
  type: soft
- id: special-right-triangles-45-45-90
  type: soft
builds-toward:
- unit-circle
- law-of-sines
- law-of-cosines
tags: [trigonometry, ratios, right-triangles]
stage: formal-systems
status: validated
---

# Trigonometric Ratios Review

## Core Idea
The six trigonometric ratios (sine, cosine, tangent, cosecant, secant, cotangent) are defined as ratios of sides in a right triangle: opposite, adjacent, and hypotenuse relative to a given acute angle. For a given angle the ratios are the same in every right triangle, whatever its size. So one known angle and one side give you all other sides. The three main ratios are sin = opposite/hypotenuse, cos = adjacent/hypotenuse and tan = opposite/adjacent (SOH-CAH-TOA). The other three are their reciprocals: csc = 1/sin, sec = 1/cos, cot = 1/tan.

## How It's Best Learned
1. Draw a right triangle with an angle of 35° and measure its sides. Work out the sine, cosine and tangent, then compare with a calculator in degree mode: 0.57, 0.82, 0.70.
2. Draw half an equilateral triangle with side 2 and half a square with side 1. Read off all the ratios for 30°, 60° and 45°.
3. From sin θ = 5/13, with θ acute, find the other five ratios without a calculator.

Before each calculation, guess: is the ratio above or below 1? Above or below 0.5?

If you are stuck on “opposite” and “adjacent”, put a finger on the angle. The leg it does not touch is the opposite one.

## Common Misconceptions
- “The opposite side is always the upright one.” It is the leg that does not touch your angle. Take the other acute angle, and opposite and adjacent swap.
- “In a larger triangle the sine is larger.” Both sides grow by the same factor, so the ratio stays.
- “sin⁻¹(x) is 1/sin(x).” sin⁻¹ gives the angle whose sine is x. The reciprocal 1/sin(x) is csc(x).
- “Sine and cosine exist only in right triangles.” The right triangle is the start. The unit circle defines them for every angle.

## Questions

```yaml
- question: "In a right triangle, angle θ sits at the bottom-left. The horizontal leg (along the bottom) has length 4 and the vertical leg has length 3. What is sin(θ)?"
  type: multiple-choice
  options: ["4/5", "3/5", "3/4", "4/3"]
  answer: 1
  explanation: "sin(θ) = opposite/hypotenuse. The side *opposite* angle θ (at bottom-left) is the vertical leg (length 3). The hypotenuse = √(3² + 4²) = 5. So sin(θ) = 3/5. The answer 4/5 is cos(θ) — using the adjacent leg instead of the opposite. Identifying which side is opposite is always relative to the angle in question."

- question: "If every side of a right triangle is doubled, the value of sin(θ) for any given angle θ in the triangle also doubles."
  type: true-false
  answer: false
  explanation: "Trig ratios are ratios of sides, so scaling all sides by the same factor cancels out. If opposite = 3 and hypotenuse = 5, then sin = 3/5. After doubling: opposite = 6, hypotenuse = 10, sin = 6/10 = 3/5 — unchanged. The angle determines the ratio; the size of the triangle does not."

- question: "Given sin θ = 3/5 for an acute angle θ, what is csc θ? And what is the difference between csc θ and sin⁻¹?"
  type: short-answer
  answer: "csc θ = 1/sin θ = 5/3. It is a ratio, hypotenuse over opposite. sin⁻¹ works the other way round: it takes a ratio and gives the angle. sin⁻¹(3/5) is about 36.9°."
  explanation: "Reciprocal means 1 divided by the value: csc = 1/sin, sec = 1/cos, cot = 1/tan. The −1 in sin⁻¹ is no exponent; it marks the inverse function."

- question: "θ is acute and cos θ = 5/13. What is tan θ?"
  type: multiple-choice
  options:
    - "5/12"
    - "12/13"
    - "12/5"
    - "13/12"
  answer: 2
  explanation: "The third side is √(13² − 5²) = 12, and it lies opposite θ. So tan θ = 12/5. 5/12 has the legs swapped, 12/13 is sin θ, and 13/12 is csc θ."

- question: "In a right triangle the angle at A is 50° and the leg opposite A is 6. About how long is the hypotenuse?"
  type: multiple-choice
  options:
    - "4.6"
    - "7.8"
    - "9.3"
    - "5.0"
  answer: 1
  explanation: "sin 50° = 6/c, so c = 6/sin 50°, about 7.8. 4.6 is 6 · sin 50°; the hypotenuse would then be shorter than a leg. 9.3 is 6/cos 50°, and 5.0 is 6/tan 50°, the other leg."
```

## Explainer

The six trigonometric ratios formalize a simple observation: in any right triangle, once you fix an angle, the *ratios* of the sides are completely determined — no matter how big or small the triangle is. Two right triangles with the same acute angle are similar, so their sides are proportional and their ratios are identical. This is why a ratio like sin(30°) = 1/2 is a fact about angles, not about any particular triangle.

SOH-CAH-TOA gives you the three primary ratios relative to a chosen acute angle θ: **sin(θ) = opposite/hypotenuse**, **cos(θ) = adjacent/hypotenuse**, **tan(θ) = opposite/adjacent**. The "opposite" and "adjacent" labels are always relative to θ — this is the most common source of error. If you move the reference angle to the other acute corner, the opposite and adjacent sides swap, and every ratio changes accordingly. Always anchor the labels to the specific angle you are working with.

The three reciprocal functions — cosecant (csc), secant (sec), and cotangent (cot) — are simply the flipped versions: csc = 1/sin, sec = 1/cos, cot = 1/tan. They carry no new information. Watch two traps. Secant belongs to cosine and cosecant to sine, not the other way round. And csc is not sin⁻¹: on a calculator, sin⁻¹(0.5) gives the angle 30°, while csc(30°) = 1/0.5 = 2.

**A worked example.** θ is acute and tan θ = 3/4. Find sin θ and sec θ. Step 1: draw a triangle with the opposite leg 3 and the adjacent leg 4. The real triangle may be larger, but it is similar, so its ratios are the same. Step 2: the hypotenuse is √(3² + 4²) = √25 = 5. Step 3: sin θ = opposite/hypotenuse = 3/5. Step 4: cos θ = 4/5, so sec θ = 5/4. Step 5: check: sin²θ + cos²θ = 9/25 + 16/25 = 1, and sin θ / cos θ = (3/5)/(4/5) = 3/4.

One important misconception to correct: trig ratios being defined via right triangles does *not* mean they only apply to right triangles. The definition via right triangles is just the entry point. From here, you will extend these functions to all angles (including obtuse and negative angles) using the unit circle, and eventually to real-number inputs representing any rotation. The right-triangle definitions you are reviewing now are the concrete foundation; the unit circle is the generalization that makes trig applicable to waves, oscillations, complex numbers, and much more.

When working with the special triangles — the 30-60-90 (sides 1, √3, 2) and 45-45-90 (sides 1, 1, √2) — you should aim to recall the ratios directly rather than re-deriving each time. You then know that sin(45°) = cos(45°) = √2/2, that sin(30°) = 1/2 and that cos(30°) = √3/2. If you forget them, draw half an equilateral triangle or half a square and read them off.
