---
id: factor-of-safety
title: Factor of Safety
domain: engineering
course: engineering-principles
prerequisites:
- id: elastic-and-plastic-behavior
  type: hard
- id: constraints-and-tradeoffs
  type: hard
- id: ratios
  type: hard
- id: load-distribution-structures
  type: soft
builds-toward:
- materials-selection-design
tags:
- factor-of-safety
- safety-margin
- design-loads
- reliability
stage: abstract-reasoning
status: validated
---
# Factor of Safety

## Core Idea
A factor of safety says how many times the largest expected load a thing could hold before it fails. You find it by division: strength ÷ expected load. A factor of 1 has no reserve at all. The reserve is for surprises, such as a larger load, a weaker piece, rust or wear. It is not there to be used.

## How It's Best Learned
1. Cut three equal strips of thin card, 4 cm by 20 cm. Fold up 1 cm along both long sides.

2. Lay one across a gap of 12 cm between two low stacks of books on the table.

3. Put coins on its middle, one at a time, until it touches the table. Write the number.

4. Do the same with the other two.

5. Take the smallest number. That is the strength you can count on.

6. The bridge has to carry 4 coins. Divide: strength ÷ 4 = factor of safety.

7. Is it below 3? Change the shape and test again.

If you are stuck: the strength goes on top and the load below. A good bridge has more than 1. You can do this alone or with a partner.

Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “More is always better.” In an airplane extra weight does harm, so engineers find the right size.
- “The factor is 5, so five times as many may get in.” The sign counts, and the reserve is for surprises.
- A high factor does not mean “it cannot fail”. Rust, wear, a changed use or a mistake in the plan can eat it up.
- “A factor of 1 is safe.” It has no reserve.
- “All parts have the same factor.” They may not, and the whole is only as good as its weakest part.

## Questions

```yaml
- question: "Three test ropes broke at 1,500, 1,200 and 1,800 N. The rope will carry 300 N. Which factor of safety can you count on?"
  type: multiple-choice
  options: ["5, for the average is 1,500 N", "6, for one of the ropes held 1,800 N", "4, for the weakest rope held 1,200 N", "0.25, for 300 N is a quarter of 1,200 N"]
  answer: 2
  explanation: "The next rope may be as weak as the weakest one, so 1,200 ÷ 300 = 4. The best rope and the average promise too much. Load ÷ strength is the fraction upside down."

- question: "An aircraft wing uses a lower factor of safety than an elevator cable because aircraft engineers are less concerned about safety."
  type: true-false
  answer: false
  explanation: "Extra weight costs an airplane fuel and load. So engineers use a smaller factor and make up for it. They know the loads well, test the parts and inspect the planes often."

- question: "Why do building codes specify minimum factors of safety rather than letting each engineer choose?"
  type: short-answer
  answer: "People who use a building cannot check it themselves. A fixed smallest factor protects them all alike. Without it, somebody could save money by leaving out some of the reserve."
  explanation: "A building code is the set of rules for safe building. It grows out of tests and past failures. An engineer may choose a larger factor, but never a smaller one."
```

## Explainer
You build a shelf for 300 N of books. N stands for newton, the unit of force. The shelf would break at 300 N. Would you put the books on it?

Probably not. Nobody knows the exact load, and no two boards are equally strong. So engineers plan a reserve. They measure it with the factor of safety:

factor of safety = strength ÷ largest expected load

The strength is the load at which the thing fails.

Here is a worked example. A thin steel cable has to hold a lamp of 200 N above a table.

1. Three test pieces broke at 1,300, 1,200 and 1,250 N.
2. The careful number is the smallest one: 1,200 N.
3. Factor = 1,200 ÷ 200 = 6.
4. Say the rule for this case asks for 5. This is our own example, not a real rule. The rule is met.
5. How heavy may a lamp be at most? 1,200 ÷ 5 = 240 N.
6. After some years rust takes away half of the strength. Now 600 ÷ 200 = 3, and the cable must be replaced.

How large should a factor be? It should be larger where people could be hurt. It should also be larger where the load is hard to know, or where a material breaks without a sign. It can be smaller where everything is measured, tested and often inspected.

US rules ask for 1.5 for parts of large airplanes. Each kilogram counts there, loads are known, and the planes are inspected all the time. A scaffold is a work platform on a frame. A scaffold for workers must hold at least 4 times the load that is meant for it, and also its own weight.

A chain of parts has only the factor of its weakest part. One weak hook spoils a strong rope.

The number is no promise. A bridge has to be inspected, because rust and wear eat up the reserve. And nobody may use the reserve as extra room.
