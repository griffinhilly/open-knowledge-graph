---
id: trapezoid-properties
title: Trapezoid Properties
domain: mathematics
course: geometry
prerequisites:
  - id: parallel-lines-and-transversals
    type: hard
  - id: midsegment-theorem
    type: soft
builds-toward:
  - coordinate-geometry-proofs
tags: [quadrilaterals, trapezoids, midsegment, isosceles-trapezoid]
stage: abstract-reasoning
status: validated
---

# Trapezoid Properties

## Core Idea
A trapezoid is a four-sided figure with a pair of parallel sides, the bases. The other two sides are the legs. On this page exactly one pair is parallel. Some books say at least one pair, so check yours. The midsegment joins the middles of the legs. It is parallel to the bases, and its length is their mean, half of their sum. With equal legs it is an isosceles trapezoid, with equal base angles and equal diagonals.

## How It's Best Learned
1. Mark the two parallel sides first. They are the bases, even if they stand upright.
2. At each leg the two angles make 180°. So 62° gives 118°.
3. For the midsegment, add the bases and halve: 6 and 14 give 10.
4. To go back, double the midsegment and take one base away: 11 and 8 give 14.
5. The area is midsegment × height. Do not halve again.
6. Use equal angles or equal diagonals only if the legs are equal.

If you are stuck, draw a diagonal, and you have two triangles.

## Common Misconceptions
- “Every trapezoid has equal legs.” Only an isosceles one.
- “The two angles at the bottom make 180°.” The two at one leg do.
- “The midsegment is a + b.” It is half of that.
- “The area is 9.5 × 6 ÷ 2.” The midsegment already has the half in it.
- “A parallelogram is never a trapezoid.” It depends on the definition. On this page it is not one, in some books it is.

## Questions

```yaml
- question: "A trapezoid has bases of 6 cm and 14 cm. How long is its midsegment?"
  type: multiple-choice
  options:
    - "20 cm"
    - "8 cm"
    - "10 cm"
    - "7 cm"
  answer: 2
  explanation: "The mean is (6 + 14) ÷ 2. The number 20 is the sum, 8 the difference, and 7 only half of the longer base."

- question: "A trapezoid has two equal legs and exactly one pair of parallel sides. What else is sure?"
  type: multiple-choice
  options:
    - "equal diagonals and equal angles at each base"
    - "equal diagonals, but the base angles can differ"
    - "equal angles at each base, but unequal diagonals"
    - "right angles at both ends of one of the bases"
  answer: 0
  explanation: "The figure can be folded onto itself, so sides, angles and diagonals match."

- question: "With the definition on this page, exactly one pair of parallel sides, a parallelogram is a trapezoid."
  type: true-false
  answer: false
  explanation: "A parallelogram has two pairs. In books that say “at least one pair”, it is a trapezoid."

- question: "The area of a trapezoid is its midsegment times its height."
  type: true-false
  answer: true
  explanation: "The midsegment is the mean of the bases, and area = (a + b) ÷ 2 × h."

- question: "Why is the midsegment as long as the mean of the bases? Draw a diagonal."
  type: short-answer
  answer: "The diagonal makes two triangles. In each of them a part of the midsegment is a midsegment of the triangle. So one part is half of the one base, and the other part is half of the other base. Together: (a + b) ÷ 2."
  explanation: "Both parts run through the middle of the diagonal, parallel to the bases, so they make one straight line."
```

## Explainer

A shelf has slanted sides. The bottom board is 60 cm long and the top board 40 cm. How long is a board halfway up?

The shape is a **trapezoid**: four sides, with one pair parallel. The parallel sides are the **bases**. The other two are the **legs**. On this page exactly one pair is parallel. Some books say at least one pair, and then a parallelogram counts too. The **height** is the straight distance between the bases.

A leg crosses two parallel lines. So the two angles at one leg make 180°.

The **midsegment** joins the middles of the legs. It is as long as the mean of the bases.

- Call the bases a and b, and the middles of the legs M and N.
- Draw one diagonal and call its middle P.
- In the first triangle, MP is a midsegment: parallel to a and half as long.
- In the second, PN is a midsegment: parallel to b and half as long.
- The bases are parallel, so MP and PN point the same way and share P. They make one straight line.
- So MN = a ÷ 2 + b ÷ 2 = (a + b) ÷ 2.

**Worked example.** The bases are 60 and 40.

- Their sum is 100.
- Half of it is 50, so the board is 50 cm long.
- Check: 50 lies between 40 and 60.

The area of a trapezoid is midsegment × height.

A trapezoid with equal legs is **isosceles**. A fold line through the middles of the bases lays one half on the other. So the base angles and the diagonals match. With bases 8 and 14 and height 4, the longer base sticks out 3 cm on each side. Each leg is then 5, since 3² + 4² = 25.

Without equal legs, only the angle sum at each leg, the midsegment and the area rule are sure. So check what is given before you use a fact.
