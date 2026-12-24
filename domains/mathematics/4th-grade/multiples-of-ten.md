---
id: multiples-of-ten
title: Multiplying by Multiples of Ten
domain: mathematics
course: 4th-grade
prerequisites:
  - id: place-value-whole-numbers
    type: hard
builds-toward:
  - multi-digit-multiplication
  - estimation-strategies
tags: [arithmetic, multiplication, place-value, patterns]
stage: concrete-operations
status: validated
---

# Multiplying by Multiples of Ten

## Core Idea
Multiplying by 10, 100, or 1,000 shifts every digit to a higher place value. 6 x 10 = 60 because 6 ones become 6 tens. This extends to multiples of ten: 30 x 40 = 1,200 because 3 x 4 = 12, then the two trailing zeros account for the tens x tens = hundreds relationship. Recognizing this pattern is critical for estimation, mental math, and understanding the partial products inside the multi-digit multiplication algorithm.

## How It's Best Learned
1. Draw 2 rows of 3 squares. Say that each square is a block of 10 by 10 dots. 6 blocks of 100 are 600. That is 20 rows of 30, so 20 × 30 = 600.
2. Make a place chart and write 7 in the ones. Ten times as much is 7 tens, 70. Again, it is 700. The digit moves one place to the left each time.
3. Go up a chain: 3 × 6 = 18, 3 × 60 = 180, 30 × 60 = 1,800.
4. Try 40 × 50. 4 × 5 = 20 has a 0 of its own, then two more: 2,000.
5. Move a ten across: 8 × 30 = 80 × 3.
6. Take 0.3 ten times. You get 3, not 0.30. A 0 at the end does nothing there.
7. Use it. About 30 lines on a page and 90 pages make about 2,700 lines.

If you are stuck, say it in tens: 4 tens × 5 tens are 20 hundreds.

## Common Misconceptions
- You count the zeros of one number only, as in 30 × 40 = 120. Draw one block of 10 by 10 and ask, "How many dots?"
- You forget that 5 × 8 = 40 has a 0 of its own. 50 × 80 is 4,000. Write the 40 first, then the two zeros.
- You write a 0 behind a decimal, as in 0.5 × 10 = 0.50. Think of ten half apples.
- You add when the numbers look easy, as in 6 × 50 = 56. Say "6 fifties."
- You think that 6 × 70 and 60 × 7 differ. Write both as 6 × 7 × 10.

## Questions

```yaml
- question: "A student calculates 0.5 × 10 by 'adding a zero' and writes the answer as 0.50. What is the correct answer, and why does the shortcut fail here?"
  type: multiple-choice
  options:
    - "0.50 — adding a zero is always the correct method for multiplying by 10"
    - "5 — the digit 5 shifts one place to the left, from tenths to ones"
    - "0.510 — you insert the zero after the 5 in the decimal"
    - "50 — any multiplication by 10 moves the answer past the decimal point"
  answer: 1
  explanation: "Multiplying by 10 is a place-value shift: every digit moves one column to the left. The 5 in the tenths place (0.5) shifts to the ones place, giving 5. 'Adding a zero' only mimics this shift for whole numbers — it fails with decimals because writing 0.50 doesn't actually change the value (0.5 = 0.50). Understanding the digit-shift principle, not the zero-appending shortcut, is what survives into decimal arithmetic."

- question: "What is 600 × 70?"
  type: multiple-choice
  options:
    - "4,200 — multiply 6 × 7, then add only the zeros from one factor"
    - "420 — multiply 6 × 7, keep one zero"
    - "42,000 — multiply 6 × 7 = 42, then add the three total trailing zeros"
    - "420,000 — count all digits, not just zeros"
  answer: 2
  explanation: "Strip the trailing zeros (two from 600, one from 70), multiply the remaining digits (6 × 7 = 42), then reattach all three zeros: 42,000. The zero-counting step is where errors cluster — be deliberate. Option A only adds zeros from one factor; option D overcounts by including non-zero digits."

- question: "4 × 300 is 12 hundreds, and 12 hundreds are 1,200."
  type: true-false
  answer: true
  explanation: "300 is 3 hundreds, so 4 × 3 hundreds = 12 hundreds. In 12 × 100, the 1 and the 2 of 12 each move two places to the left: 1,200."

- question: "The 'add a zero' shortcut for multiplying by 10 works for every type of number, including decimals."
  type: true-false
  answer: false
  explanation: "The shortcut works only for whole numbers. For decimals, 'adding a zero' to 0.5 gives 0.50, which equals 0.5 — unchanged. The actual operation is a place-value shift, and that shift must be performed correctly regardless of number type. Memorizing the shortcut without understanding why it works leaves students stranded when decimals appear."

- question: "Explain why the 'add a zero' shortcut works for whole numbers but fails for 0.5 × 10."
  type: short-answer
  answer: "With a whole number, every digit moves one place to the left, the ones place is left empty and a 0 fills it: 7 × 10 = 70. With 0.5, the 5 moves from the tenths to the ones, which gives 5, and no place is left empty. 0.50 is the same number as 0.5."
  explanation: "The misconception is treating the shortcut as the rule instead of as a consequence of place-value shifting. Students who understand the underlying mechanism can handle any variant — decimals, large numbers, chains of multiples — without needing a separate rule for each case."
```

## Explainer

You already know place value — that the digit 6 means different things in 6, 60, and 600 depending on where it sits. Multiplying by a power of ten is precisely a **place-value shift**: every digit moves one column to the left for each factor of 10. When you compute 6 × 10, the 6 in the ones place becomes a 6 in the tens place, giving 60. When you compute 6 × 100, it shifts two places left, giving 600. The zeros you see in the answer aren't magic — they are placeholders that show how far the digits moved.

Now extend this to **multiples of ten**: numbers like 30, 40, 700, or 5,000. To multiply 4 × 30, think of it as 4 × (3 × 10). You can reorder: first multiply 4 × 3 = 12, then multiply 12 × 10 = 120. This works because multiplication is associative (you can group factors in any order). For 60 × 70: that's (6 × 10) × (7 × 10) = (6 × 7) × (10 × 10) = 42 × 100 = 4,200. The core multiplication gives you the leading digits; then you count the total zeros from both factors and append them.

A reliable procedure: (1) ignore all trailing zeros, (2) multiply the remaining digits, (3) count how many total zeros you stripped away, (4) reattach exactly that many zeros. For 600 × 70: strip zeros to get 6 × 7 = 42, count three total zeros (two from 600, one from 70), reattach to get 42,000. Take care with zeros. Some products have a zero of their own: in 50 × 80, 5 × 8 = 40, then come two more zeros, which makes 4,000.

Understanding *why* this works — digit shifting, not formula memorizing — is crucial for what comes next. Multi-digit multiplication (like 46 × 38) is built out of exactly these partial products: 6 × 8, 6 × 30, 40 × 8, 40 × 30. Each of those is a multiples-of-ten calculation. And when you eventually multiply decimals (0.5 × 10), the place-value logic still applies — digits shift left — but you can't "add a zero" blindly, because 0.5 × 10 = 5, not 0.50. The understanding, not the shortcut, is what travels.
