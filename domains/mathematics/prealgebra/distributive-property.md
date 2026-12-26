---
id: distributive-property
title: The Distributive Property
domain: mathematics
course: prealgebra
prerequisites:
- id: variable-expressions
  type: hard
- id: multiplying-integers
  type: hard
- id: properties-of-operations
  type: soft
- id: commutative-property-multiplication-3rd
  type: soft
builds-toward:
- two-step-equations
- multiplying-polynomials
- factoring-gcf
tags:
- distributive-property
- expressions
- multiplication
- algebra
stage: abstract-reasoning
status: validated
---
# The Distributive Property

## Core Idea
A factor in front of parentheses multiplies each part inside: 3(x + 4) = 3x + 12. In letters this is a(b + c) = ab + ac. It is called the distributive property.

A minus belongs to the factor, so −2(x − 3) = −2x + 6. You can also go backwards and take a common factor out: 6x + 15 = 3(2x + 5).

## How It's Best Learned
1. Try the rule with numbers first: 3(10 + 2) = 3 × 12 = 36, and 30 + 6 = 36.
2. Draw a rectangle 3 wide and x + 4 long. Cut it into the parts 3x and 12.
3. Write 3(x + 4) = 3x + 12. Draw an arrow from the 3 to each part.
4. With a minus, as in −2(x − 3), work out −2 × x and −2 × (−3).
5. Test with x = 1. You get −2 × (−2) = 4, and −2 + 6 = 4.
6. Go back: 6 divides both parts of 12x + 18, so it is 6(2x + 3).
7. Use the rule in your head: 7 × 98 = 700 − 14.

If you are stuck, count the parts inside the parentheses. After you multiply out, there must be as many parts.

## Common Misconceptions
- “3(x + 4) = 3x + 4.” The 4 gets the 3 too: 3x + 12.
- “−2(x − 3) = −2x − 6.” Since −2 × (−3) = 6, the answer is −2x + 6.
- “8x + 8 = 8(x).” A 1 must stay: 8(x + 1).
- “3 × (x × 4) = 3x × 12.” There is no sum inside, so it is 12x.
- “9 − 2(x + 1) = 7(x + 1).” Times comes before minus: the answer is 7 − 2x.

## Questions

```yaml
- question: "What is −3(2x − 5) without parentheses?"
  type: multiple-choice
  options:
    - "−6x − 5"
    - "−6x − 15"
    - "−6x + 15"
    - "6x − 15"
  answer: 2
  explanation: "−3 × 2x = −6x, and −3 × (−5) = 15. The answer −6x − 5 leaves the 5 alone, and −6x − 15 misses the sign."

- question: "Which one is 18x + 30, factored as far as it goes?"
  type: multiple-choice
  options:
    - "2(9x + 15)"
    - "6(3x + 5)"
    - "3(6x + 10)"
    - "6(3x + 30)"
  answer: 1
  explanation: "6 is the greatest common factor. Inside 9x + 15 and 6x + 10 you can still divide. 6(3x + 30) would be 18x + 180."

- question: "A rectangle of width 3 and length x + 4 is cut into a part x long and a part 4 long. Both parts have the width 3."
  type: true-false
  answer: true
  explanation: "That is why the 3 multiplies both x and 4."

- question: "3(x + 4) = 3x + 4 is right for every x."
  type: true-false
  answer: false
  explanation: "For x = 0 it says 12 = 4. The right form is 3x + 12."

- question: "Why are 3(2x + 5) = 6x + 15 and 6x + 15 = 3(2x + 5) the same rule?"
  type: short-answer
  answer: "Both say that the two sides are equal for every x. You only read it from the other end."
  explanation: "From left to right you multiply out. From right to left you take a common factor out, which is called factoring."
```

## Explainer

How much is 7 × 98? You can find it without paper. Think of 98 as 100 − 2. Seven hundreds are 700, and seven twos are 14. So the answer is 700 − 14 = 686.

This works because a factor reaches every part. Picture a rectangle 3 wide and x + 4 long, and cut it across. One piece has the area 3x, and the other has the area 12. Together they are the whole rectangle, so 3(x + 4) = 3x + 12.

In letters, the rule is a(b + c) = ab + ac. With a minus inside it is a(b − c) = ab − ac. This is called the distributive property.

Here is one example from start to end: −2(x − 3) + 1. The factor is −2, with its sign. First, −2 × x = −2x. Next, −2 × (−3) = 6. Now you have −2x + 6 + 1, which is −2x + 7. Test it with x = 1. The start gives −2 × (−2) + 1 = 5. The result gives −2 + 7 = 5.

A minus alone in front of parentheses works like −1. So −(x − 7) = −x + 7.

You can also run the rule backwards. In 12x + 18, the greatest number that divides both parts is 6. So 12x + 18 = 6(2x + 3). Check by multiplying out again. Going backwards like this is called factoring.

The rule has limits. It works over plus and minus only. In 3 × (x × 4) there is no sum, so the answer is just 12x. And in 12 ÷ (2 + 4) you may not split the division. That is 12 ÷ 6 = 2, but 12 ÷ 2 + 12 ÷ 4 = 9.

More parts are no problem: 2(x + y + 3) = 2x + 2y + 6. Each of the three parts gets the 2.
