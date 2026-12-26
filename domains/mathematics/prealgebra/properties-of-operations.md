---
id: properties-of-operations
title: Properties of Operations
domain: mathematics
course: prealgebra
prerequisites:
- id: adding-integers
  type: soft
- id: multiplying-integers
  type: hard
builds-toward:
  - combining-like-terms
  - distributive-property
  - solving-multi-step-equations
tags: [commutative, associative, identity, properties, algebra]
stage: abstract-reasoning
status: validated
---

# Properties of Operations

## Core Idea
Four **properties** tell what you may do in a sum or a product without changing its value.
**Commutative** lets you change the order: 3 + 5 = 5 + 3. **Associative** lets you change the grouping: (8 + 5) + 5 = 8 + (5 + 5).
**Identity** says that adding 0 or multiplying by 1 changes nothing.
**Inverse** says that a number plus its opposite is 0, and a number (not 0) times its reciprocal is 1.

## How It's Best Learned
1. Work out 25 · 37 · 4 the short way, with 25 · 4 first. Say what you moved: order, then grouping.
2. For each property, write one example with numbers and one with letters.
3. Test order with minus: 10 − 3 and 3 − 10. One case that fails is enough.
4. Test grouping with minus: (10 − 4) − 2 = 4, but 10 − (4 − 2) = 8.
5. Write 10 − 3 as 10 + (−3). Now the terms may change places.
6. Solve x + 5 = 12 slowly, and name each step: inverse, then identity.

If you are stuck, ask whether the numbers changed places or only the parentheses moved.

## Common Misconceptions
- “10 − 3 = 3 − 10.” These are 7 and −7. Order may change only in sums and products.
- “(2 + 7) + 3 = (7 + 2) + 3 is grouping.” The numbers changed places, so it is order: commutative.
- “24 ÷ (4 ÷ 2) = (24 ÷ 4) ÷ 2.” These are 12 and 3.
- “Identity gives 0 or 1.” Identity leaves the number as it is. Inverse gives 0 or 1.
- “It worked for three examples, so it is a rule.” One case that fails breaks it. Examples alone never prove it.

## Questions

```yaml
- question: "Kai writes 10 − 3 = 3 − 10, “because order does not matter”. What is right?"
  type: multiple-choice
  options:
    - "Order never matters: both are 7."
    - "Order matters here: 7 is not −7."
    - "He mixed up order and grouping."
    - "It holds only for numbers under 10."
  answer: 1
  explanation: "The commutative property holds for sums and products only. One case that fails is enough."

- question: "Which property is used in x + 0 = x?"
  type: multiple-choice
  options:
    - "inverse"
    - "commutative"
    - "identity"
    - "associative"
  answer: 2
  explanation: "Adding 0 leaves a number as it is. Inverse would be x + (−x) = 0."

- question: "(a − b) − c is always equal to a − (b − c), because grouping does not matter."
  type: true-false
  answer: false
  explanation: "(10 − 4) − 2 = 4, but 10 − (4 − 2) = 8. Grouping may change only in sums and products."

- question: "A number and its opposite always add up to 0."
  type: true-false
  answer: true
  explanation: "For example, 5 + (−5) = 0. You use this inverse property to get x alone in x + 5 = 12."

- question: "Work out 25 · 37 · 4 without a calculator. Which two properties let you do it quickly?"
  type: short-answer
  answer: "25 · 4 = 100 and 100 · 37 = 3,700. The commutative property lets 37 and 4 change places, and the associative property lets you group 25 and 4."
  explanation: "In a sum or a product you may change order and grouping. With minus or divided by you may not."
```

## Explainer

What is 48 + 67 + 52? Many people add 48 and 52 first, get 100, and then add 67. The **properties of operations** say why that is allowed.

The **commutative** property is about order. In a sum or a product, numbers may change places: a + b = b + a and a · b = b · a. For products, picture a rectangle of dots. Turn it a quarter. Rows become columns, but no dot is lost.

The **associative** property is about grouping. You may move the parentheses: (a + b) + c = a + (b + c). The same holds for products.

The **identity** property says that some numbers change nothing: 7 + 0 = 7 and 7 · 1 = 7. The **inverse** property undoes a number: 7 + (−7) = 0 and 7 · 1/7 = 1. The number 1/7 is called the reciprocal of 7. The number 0 has no reciprocal.

Here is a worked example. Solve x + 5 = 12 and name each step.

Add −5 on both sides:
(x + 5) + (−5) = 12 + (−5)
Use the associative property:
x + (5 + (−5)) = 7
Use the inverse property:
x + 0 = 7
Use the identity property:
x = 7

These rules fail for minus and divided by. 10 − 3 is 7, but 3 − 10 is −7. (10 − 4) − 2 is 4, but 10 − (4 − 2) is 8. 8 ÷ 4 is 2, but 4 ÷ 8 is one half.

There is a way out for minus. Write it as adding the opposite. Then 10 − 3 becomes 10 + (−3), and you may turn it around.

One failing case is enough to stop a rule. Many cases that work do not prove it. You need a reason that fits every number.

The rules save work. To find 25 × 17 × 4, swap and group: 25 × 4 = 100, and then 100 × 17 = 1,700.
