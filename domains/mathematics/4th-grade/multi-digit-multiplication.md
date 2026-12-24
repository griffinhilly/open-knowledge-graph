---
id: multi-digit-multiplication
title: Multi-Digit Multiplication
domain: mathematics
course: 4th-grade
prerequisites:
- id: place-value-whole-numbers
  type: hard
- id: multiples-of-ten
  type: hard
- id: distributive-property-intro
  type: soft
- id: arrays
  type: soft
- id: equal-groups
  type: soft
- id: repeated-addition-to-multiplication
  type: soft
- id: associative-property-multiplication
  type: soft
- id: estimation-in-multiplication
  type: soft
- id: multiplication-facts-within-100
  type: soft
- id: two-digit-by-one-digit-multiplication
  type: soft
- id: area-of-rectangles
  type: soft
- id: arrays-2nd-grade
  type: soft
- id: equal-groups-2nd-grade
  type: soft
- id: associative-property-multiplication-3rd
  type: soft
builds-toward:
- intro-to-long-division
- multiplying-decimals
- area-of-rectangles
tags:
- arithmetic
- multiplication
- place-value
- algorithms
stage: concrete-operations
status: validated
---
# Multi-Digit Multiplication

## Core Idea
Multiplying multi-digit numbers (e.g., 36 x 24) means finding the total when you have 24 groups of 36 (or equivalently, the area of a 36-by-24 rectangle). The standard algorithm breaks this into partial products using place value: 36 x 4 and 36 x 20, then adds the results. Each partial product is itself a multi-digit-by-single-digit multiplication with possible regrouping. Understanding that the algorithm is an organized application of the distributive property -- (30 + 6) x (20 + 4) -- gives students insight into why it works rather than just how.

## How It's Best Learned
You need paper, a pencil and two colors.

1. Take 36 × 24. Guess first: 36 is near 40 and 24 is near 20, so it is about 800.
2. Draw a rectangle. Write 36 along the top and 24 down the side.
3. Cut the top into 30 and 6, and the side into 20 and 4.
4. Fill the four pieces: 30 × 20 = 600, 6 × 20 = 120, 30 × 4 = 120 and 6 × 4 = 24.
5. Add them: 600 + 120 + 120 + 24 = 864. That is near your guess.
6. Now work it out the short way, in two rows: 36 × 4 = 144 and 36 × 20 = 720. Together they make 864.
7. Color the two pieces that hide in the first row. Use the other color for the two in the second row.
8. Try 23 × 14 alone. The rows are 92 and 230, and they make 322.

If you are stuck, go back to the rectangle and ask which piece is still empty.

## Common Misconceptions
- You may multiply by 2 when the 2 stands for 20. Ask what the digit is worth: 36 × 20 is 720, not 72.
- You may take only tens times tens and ones times ones. 45 × 32 is more than 1200 + 10, because two pieces are missing. Draw the rectangle to find them.
- You may forget a number that you carried. Write it small above the next place.
- You may be happy with any answer. Compare it with a guess: 216 is far too small for 36 × 24.

## Questions

```yaml
- question: "Somebody works out 36 × 24. They write 144 for 36 × 4 and 72 for 36 × 2, and get 216. What went wrong?"
  type: multiple-choice
  options:
    - "36 × 4 was worked out wrongly; it is not 144."
    - "The 2 in 24 stands for 20, so 720 is needed, not 72."
    - "The two rows were added wrongly; they do not make 216."
    - "The numbers should have been written as 24 × 36."
  answer: 1
  explanation: "The 2 in 24 is worth 20, and 36 × 20 is 720. Then 144 + 720 = 864. A guess shows the slip at once: 40 × 20 is 800, and 216 is far away from that."

- question: "The standard algorithm for multi-digit multiplication is built on the distributive property."
  type: true-false
  answer: true
  explanation: "36 × 24 is the same as (30 + 6) × (20 + 4), which distributes to four partial products: 30×20, 30×4, 6×20, and 6×4. The standard algorithm organizes these partial products efficiently. Understanding this connection is what makes the algorithm meaningful rather than arbitrary — every step corresponds to a real multiplication that the distributive property says must be included."

- question: "Why does the area model help students understand multi-digit multiplication better than jumping straight to the standard algorithm?"
  type: short-answer
  answer: "The area model makes each partial product visible as a physical region of a rectangle, so students can see why all four products must be included and why place value matters. The standard algorithm compresses these steps, which makes it faster but hides the reasoning — students who only learn the algorithm often can't explain why it works or catch their own errors."
  explanation: "The area model directly represents multiplication as the area of a rectangle partitioned by place value. Each sub-rectangle corresponds to one partial product. Students who build the algorithm from this visual foundation understand that the '720' in 36 × 24 is not magic — it is the area of the 36-by-20 region. This understanding is what lets them detect and correct errors like the place-value mistake in the multiple-choice question."
```

## Explainer

36 × 24 means 24 rows of 36. That is a lot to count, but you can cut both numbers into tens and ones. 36 is 30 + 6, and 24 is 20 + 4.

Think of a rectangle with 36 along the top and 24 down the side. The two cuts make four pieces. They hold 30 × 20 = 600, 6 × 20 = 120, 30 × 4 = 120 and 6 × 4 = 24. Together that is 864. Every part of one number meets every part of the other, so there are four pieces and not two.

The short way puts the four pieces in two rows. The first row is 36 × 4 = 144. In the drawing this is the strip that is 4 high. The second row is 36 × 20 = 720. This is the strip that is 20 high. It ends in 0 because it counts tens. Now add the rows: 144 + 720 = 864.

Guess before you work. 36 is near 40 and 24 is near 20, so the answer should be about 40 × 20 = 800. The answer 864 fits. What if you got 216? That comes out when the 2 in 24 is read as 2 and not as 20, because 144 + 72 = 216. And 8640 would be ten times too much. Your guess shows both slips at once.

You can use this to find how many there are when you cannot count one by one. How many letters are on a page of your book? Count the letters in one line and the lines on the page. Then multiply the two numbers.
