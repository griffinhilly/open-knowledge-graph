---
id: similar-triangles-sss-sas
title: "Similar Triangles: SSS and SAS Similarity"
domain: mathematics
course: geometry
prerequisites:
  - id: similar-triangles-aa
    type: hard
  - id: proportions
    type: hard
builds-toward:
  - proportions-in-similar-triangles
tags: [similarity, triangles, SSS, SAS, proportionality]
stage: abstract-reasoning
status: validated
---

# Similar Triangles: SSS and SAS Similarity

## Core Idea
You can tell from the sides alone that two triangles are similar, which means the same in shape. All three pairs of sides must have the same ratio: this is SSS. Two pairs with the same ratio are enough if the angles between them are equal: this is SAS. In congruent triangles that ratio is 1.

## How It's Best Learned
1. Write the sides of each triangle by size: 6, 8, 10 and 9, 12, 15.
2. Divide pair by pair, with the same triangle on top every time: 9/6, 12/8, 15/10. Each is 1.5, so they are similar.
3. Try 6, 8, 10 and 8, 10, 12. The results 8/6, 10/8 and 12/10 differ. They are not similar, although each side is 2 longer.
4. With only two pairs of sides, look for the angle where the two sides meet.
5. Use it: the same number gives you every missing side.

If you are stuck, ask yourself: is this about “how much more” or “how many times as much”? Only the second keeps the shape.

## Common Misconceptions
- “Each side is 2 cm longer, so the shape is the same.” The ratios must be equal, not the differences.
- “Any equal angle will do for SAS.” It must lie between the two sides.
- “SSS always means equal sides.” For similar triangles it means equal ratios.
- “The sides are in another order, so they are not similar.” Pair them by size first.

## Questions

```yaml
- question: "One triangle has sides 6, 9 and 12. Another has sides 4, 6 and 8. What is true?"
  type: multiple-choice
  options:
    - "They are congruent by SSS."
    - "They are similar by SSS."
    - "They are not similar."
    - "An angle is needed first."
  answer: 1
  explanation: "The ratios 6/4, 9/6 and 12/8 all equal 3/2. The ratios are equal, but the sides are not."

- question: "PQ = 5, PR = 10 and the angle at P is 40°. XY = 3, XZ = 6 and the angle at Y is 40°. Does SAS show that the triangles are similar?"
  type: multiple-choice
  options:
    - "Yes, the ratios are equal."
    - "Yes, both have a 40° angle."
    - "No, the angle at X is needed."
    - "No, SAS needs three ratios."
  answer: 2
  explanation: "The sides XY and XZ meet at X. The 40° at Y do not lie between them."

- question: "If all three pairs of sides have the same ratio, the triangles are similar, even if no angle is given."
  type: true-false
  answer: true
  explanation: "Three sides fix the angles of a triangle. So equal ratios give the same shape."

- question: "For SAS any equal angle will do, wherever it lies."
  type: true-false
  answer: false
  explanation: "The angle must lie between the two sides whose ratios are equal."

- question: "What is the difference between SSS for congruent triangles and SSS for similar triangles?"
  type: short-answer
  answer: "For congruent triangles the three pairs of sides are equal. For similar triangles the three pairs have the same ratio."
  explanation: "Congruent is the special case in which that ratio is 1."
```

## Explainer

A model car and the real car have the same shape. Every length of the car is multiplied by the same number to get the real one. For triangles you can test this with a ruler alone, without any protractor.

The first test is SSS. Pair the sides by size: shortest with shortest, middle with middle, longest with longest. Divide each pair. If the three results are equal, the triangles are similar.

The second test is SAS. Here you need two equal ratios, and the angle between those two sides must be equal in both triangles.

Here is an example. One triangle has sides 4, 6 and 8. Another has sides 12, 6 and 9. Are they similar?

Put the second list in order: 6, 9, 12.
6 / 4 = 1.5
9 / 6 = 1.5
12 / 8 = 1.5
All three are equal, so the triangles are similar by SSS.
That means their angles match. The angle across from 8 equals the angle across from 12.

Now see why adding fails. Add 2 to each side of the first triangle. You get 6, 8 and 10. Then 6 / 4 = 1.5, but 8 / 6 is about 1.33. The shape has changed.

Here is a short proof with SAS. In triangle ABC, let D be the middle of AB and E the middle of AC.

AD / AB = 1/2 and AE / AC = 1/2.
Both triangles, ADE and ABC, have the angle at A.
That angle lies between these sides.
So ADE and ABC are similar by SAS.
Then DE is half of BC.
The angles at D and B are equal, so DE is parallel to BC.

Take care with four-sided shapes. There the sides do not fix the angles. A square and a slanted rhombus have equal ratios of sides, but their shapes differ. These two tests are only for triangles.
