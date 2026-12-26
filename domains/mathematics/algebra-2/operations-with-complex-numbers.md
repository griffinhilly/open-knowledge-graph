---
id: operations-with-complex-numbers
title: Operations with Complex Numbers
domain: mathematics
course: algebra-2
prerequisites:
  - id: complex-numbers-intro
    type: hard
  - id: multiplying-polynomials
    type: hard
builds-toward:
  - solving-quadratic-equations-completing-the-square
  - fundamental-theorem-of-algebra
tags: [complex-numbers, addition, multiplication, conjugates]
stage: abstract-reasoning
status: validated
---

# Operations with Complex Numbers

## Core Idea
To add or subtract complex numbers, work with the real parts and the imaginary parts apart. To multiply, multiply every part by every part. Then put −1 in place of i².

The conjugate of a + bi is a − bi. It has the other sign in front of the part with i. A number times its conjugate is a² + b², with no i left. That is how you divide. Multiply top and bottom by the conjugate of the bottom.

## How It's Best Learned
1. Subtract (3 + 2i) − (1 − 5i) to get 2 + 7i. Watch both signs.
2. Multiply with four products: (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 5 + i.
3. Multiply 2 + 3i by 2 − 3i. You get 13, and the i is gone.
4. Use this to divide: 4/(1 + i) = 4(1 − i)/2 = 2 − 2i.
5. Check each division by multiplying back.
6. Draw 3 + 4i as a point. Its distance from 0 is √(9 + 16) = 5.

If you are stuck, write x in place of i and work as usual. Then put −1 for x².

## Common Misconceptions
- “(3 + 2i)² = 9 + 4 = 13.” The middle product is missing, and i² is −1. The result is 5 + 12i.
- “−i² = −1.” Since i² is −1, −i² is 1.
- “Divide real by real and i by i.” Multiply back and see that it fails. Use the conjugate.
- “The conjugate of −3 + 4i is 3 − 4i.” The real part stays, so it is −3 − 4i.
- “The distance of 3 + 4i from 0 is 7.” It is √(9 + 16) = 5.

## Questions

```yaml
- question: "What is (2 + 3i)(1 − i)?"
  type: multiple-choice
  options:
    - "2 − 3i"
    - "−1 + i"
    - "5 + i"
    - "2 + i"
  answer: 2
  explanation: "The four products are 2 − 2i + 3i − 3i². Since −3i² is +3, you get 5 + i. The answer −1 + i takes i² as 1, and 2 + i drops the last product."

- question: "What is (3 + i)/(1 + 2i)?"
  type: multiple-choice
  options:
    - "1 − i"
    - "3 + 0.5i"
    - "5 − 5i"
    - "1 + i"
  answer: 0
  explanation: "Multiply top and bottom by 1 − 2i to get (5 − 5i)/5 = 1 − i. Check: (1 − i)(1 + 2i) = 3 + i. The number 5 − 5i forgets the bottom, and 3 + 0.5i divides part by part."

- question: "A complex number times its conjugate is always a real number."
  type: true-false
  answer: true
  explanation: "(a + bi)(a − bi) = a² − b²i² = a² + b². The two middle products cancel."

- question: "The distance of 3 + 4i from 0 is 7."
  type: true-false
  answer: false
  explanation: "It is the slanted side of a right triangle with sides 3 and 4: √(9 + 16) = 5."

- question: "Why do you multiply top and bottom by the conjugate of the bottom? Show it for 2/(1 − i)."
  type: short-answer
  answer: "The bottom times its conjugate has no i, so you can divide by it. 2(1 + i)/((1 − i)(1 + i)) = 2(1 + i)/2 = 1 + i."
  explanation: "Top and bottom get the same factor, so the value stays. Check: (1 + i)(1 − i) = 2."
```

## Explainer

Remember that i² = −1. A **complex number** a + bi has a real part a and an imaginary part b.

**Add and subtract** like with like. For example, (3 + 2i) + (1 − 5i) = 4 − 3i.

**Multiply** with four products, then put −1 for i². So (2 + 3i)(1 − i) = 5 + i.

The number a − bi is the **conjugate** of a + bi. Multiply the two: (2 + 3i)(2 − 3i) = 4 + 9 = 13. No i is left, because the middle products −6i and +6i cancel. This helps you divide.

**One example from start to end.** Work out (3 + i)/(1 + 2i).

Multiply top and bottom by 1 − 2i, the conjugate of the bottom.

The top is 3 − 6i + i − 2i² = 5 − 5i.

The bottom is 1 + 4 = 5.

The result is 1 − i.

Check by multiplying back: (1 − i)(1 + 2i) = 1 + 2i − i − 2i² = 3 + i. That is the top you began with.

**Distance.** Draw the real part across and the imaginary part up. Then 3 + 4i is the point (3, 4). By the Pythagorean theorem, it is √(9 + 16) = 5 from 0. This distance is called the **modulus**.

Now multiply 3 + 4i by its conjugate. You get 9 + 16 = 25. That is the square of the distance. So the conjugate gives you a second way to the modulus: multiply, then take the square root.

Here is the same idea for 5 − 12i. Its conjugate is 5 + 12i. The product is 25 + 144 = 169, and √169 = 13. So 5 − 12i lies 13 away from 0.

A distance is never negative. It is 0 only for the number 0 itself.
