---
id: multiplying-mixed-numbers
title: Multiplying Mixed Numbers
domain: mathematics
course: 5th-grade
prerequisites:
  - id: multiplying-fractions
    type: hard
  - id: mixed-numbers-and-improper-fractions
    type: hard
builds-toward:
  - dividing-fractions
tags: [fractions, multiplication, mixed-numbers]
stage: concrete-operations
status: validated
---

# Multiplying Mixed Numbers

## Core Idea
To multiply mixed numbers, first change them to improper fractions (top number bigger than the bottom), then multiply the numerators and the denominators: 2 1/3 × 1 1/2 = 7/3 × 3/2 = 21/6 = 3 1/2. You can also split both numbers, 2 1/3 × 1 1/2 = 2 × 1 + 2 × 1/2 + 1/3 × 1 + 1/3 × 1/2, but with four partial products it is easy to slip. Changing to improper fractions is more reliable. Estimate first, so you can check that your answer makes sense: 2 1/3 × 1 1/2 is about 2 × 1.5 = 3.

## How It's Best Learned
You need squared paper, a pencil and two colors.

1. Take 2 1/2 × 3 1/2. Guess first. It is more than 2 × 3 = 6 and less than 3 × 4 = 12.
2. Draw a rectangle 2 1/2 squares high and 3 1/2 squares long. Color the whole squares in one color and the broken ones in the other.
3. Count 6 whole squares, 5 halves, and 1 fourth in the corner.
4. Add them: 6 + 2 1/2 + 1/4 = 8 3/4. It lies between 6 and 12.
5. Now try the short way. 2 1/2 is 5/2, and 3 1/2 is 7/2.
6. Multiply top times top and bottom times bottom. You get 35/4, which is 8 3/4.
7. Try 2 1/3 × 1 1/2 both ways. The four pieces 2, 1, 1/3 and 1/6 make 3 1/2. And 7/3 × 3/2 = 21/6 = 3 1/2.
8. Multiply by a whole number: 3 1/4 × 2 is 6 and 2/4, so 6 1/2.

If you get stuck, draw the rectangle and ask which piece is not counted yet.

## Common Misconceptions
- You may multiply only whole by whole and part by part, and write 2 1/3 × 1 1/2 = 2 1/6. Two pieces are missing, so draw the rectangle.
- You may lose the top number when you change the form, and write 1 3/4 = 4/4. 1 is 4/4, and 3 more make 7/4.
- You may add and not multiply. Say it as so many times so much.
- You may think 21/6 is wrong. It is the same number as 3 1/2. Write it as 3 1/2 if you want to see the size.

## Questions

```yaml
- question: "A student computes 2⅓ × 1½ by multiplying the whole-number parts (2 × 1 = 2) and the fraction parts (⅓ × ½ = ⅙) separately, getting 2⅙. What is wrong with this method?"
  type: multiple-choice
  options:
    - "The student added the results instead of multiplying them together"
    - "The student should multiply fractions before whole numbers"
    - "The student missed two of the four pieces: 2 × ½ and ⅓ × 1"
    - "The student forgot to find a common denominator before multiplying"
  answer: 2
  explanation: "Multiplying separately misses two pieces. (2 + ⅓)(1 + ½) has four pieces: 2×1, 2×½, ⅓×1 and ⅓×½. The shortcut computes only 2×1 and ⅓×½. The two missing pieces, 2×½ = 1 and ⅓×1 = ⅓, add 1⅓ to the answer. The correct answer is 3½, not 2⅙. Changing to improper fractions (7/3 × 3/2 = 21/6 = 3½) avoids this problem."

- question: "Why can it help to write 2 1/3 as 7/3 and 1 1/2 as 3/2 before you multiply?"
  type: multiple-choice
  options:
    - "The numbers get larger, and larger numbers are easier to multiply."
    - "One multiplication does the work of four pieces."
    - "Mixed numbers cannot be multiplied in any other way."
    - "The result is then a whole number every time."
  answer: 1
  explanation: "7/3 × 3/2 = 21/6 = 3 1/2 in one go. With the mixed numbers you need four pieces: 2, 1, 1/3 and 1/6. Both ways are right, but with four pieces it is easy to lose one."

- question: "Before computing 2⅓ × 1½, it is useful to estimate the answer (approximately 2 × 2 = 4) so you can check whether your final answer is reasonable."
  type: true-false
  answer: true
  explanation: "Estimation is a built-in error check. 2⅓ lies between 2 and 3, and 1½ lies between 1 and 2, so the product lies between 2 × 1 = 2 and 3 × 2 = 6. The correct answer of 3½ is in that range and near 4. If a calculation produced 21 or 0.35, the estimate would immediately reveal an error (likely a misplaced decimal or a unit error). Estimating first takes seconds and prevents accepting obviously wrong answers."

- question: "To multiply 2⅓ × 1½, you can multiply the whole-number parts and fraction parts separately: the answer is (2 × 1) + (⅓ × ½) = 2⅙."
  type: true-false
  answer: false
  explanation: "This is an easy slip to make. The separate-parts method misses two of the four pieces, 2 × ½ = 1 and ⅓ × 1 = ⅓, which together add 1⅓ to the product. The correct answer is 3½. The reliable method is to convert both mixed numbers to improper fractions first: 7/3 × 3/2 = 21/6 = 3½."

- question: "Why does the shortcut of 'multiply whole parts together and fraction parts together' give the wrong answer for 2⅓ × 1½? Which pieces does it miss, and why does converting to improper fractions avoid this problem?"
  type: short-answer
  answer: "The shortcut only computes 2×1 and ⅓×½, but there are four pieces: 2×1, 2×½, ⅓×1 and ⅓×½. Two pieces (2×½ = 1 and ⅓×1 = ⅓) are missing, so the answer is 1⅓ too small. With improper fractions (7/3 × 3/2) one multiplication does the work of all four pieces, so none can be forgotten."
  explanation: "A mixed number is a sum (2 + ⅓), so multiplying two mixed numbers means multiplying two sums — so each part of one has to meet each part of the other. The shortcut is appealing because it feels analogous to how you add mixed numbers (add whole parts, add fraction parts), but multiplication doesn't work that way. The convert-first method sidesteps the whole issue by eliminating the addition structure before multiplying."
```

## Explainer

2 1/3 means 2 and 1/3 more. So in 2 1/3 × 1 1/2 each part of one number meets each part of the other, and you get four pieces. Think of a rectangle 2 1/3 long and 1 1/2 high. Cut each side into its whole part and the rest.

The pieces are 2 × 1 = 2, 2 × 1/2 = 1, 1/3 × 1 = 1/3 and 1/3 × 1/2 = 1/6. Together they make 3 1/2. If you counted only the first and the last piece, you would get 2 1/6. That is too small, because two pieces of the rectangle are missing.

There is a short way too. Write both numbers as one fraction. 2 is 6/3, and 1/3 more is 7/3. 1 1/2 is 3/2. Now multiply top times top and bottom times bottom: 7/3 × 3/2 = 21/6. How much is that? 18/6 is 3, and the 3/6 that are left are a half. So it is 3 1/2 again.

Guess before you work, and you will notice a large slip. 2 1/3 × 1 1/2 is more than 2 × 1 = 2 and less than 3 × 2 = 6. You can come closer. 2 1/3 is near 2, and 2 times 1 1/2 is 3, so the answer is a bit over 3.

In the kitchen you can often do it in your head. Say you need 1 1/2 times 2 1/4 cups. Take 2 1/4 and half of it, which is 1 1/8. That makes 3 3/8 cups.

An answer can be written in more than one way. 21/6, 7/2 and 3 1/2 are all right, and 3 1/2 shows the size best.
