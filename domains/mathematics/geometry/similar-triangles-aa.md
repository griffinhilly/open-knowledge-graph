---
id: similar-triangles-aa
title: 'Similar Triangles: AA Similarity'
domain: mathematics
course: geometry
prerequisites:
- id: triangle-angle-sum
  type: hard
- id: proportions
  type: hard
- id: triangle-inequality
  type: soft
- id: solving-proportions
  type: soft
- id: scale-drawings-and-maps
  type: soft
builds-toward:
- similar-triangles-sss-sas
- proportions-in-similar-triangles
- right-triangle-trigonometry-intro
tags:
- similarity
- triangles
- AA
- proportionality
stage: abstract-reasoning
status: validated
---
# Similar Triangles: AA Similarity

## Core Idea
Two triangles are similar when they have the same shape: equal angles, and all sides multiplied by the same number. Two pairs of equal angles are enough to show this. This is the AA test. The third angles are then equal too, because each triangle adds up to 180°. Similar triangles may have different sizes.

## How It's Best Learned
1. Draw a side of 5 cm with 50° at one end and 60° at the other. Draw it again with a side of 10 cm.
2. Measure the other sides. Each is twice as long.
3. Work out the third angle of both: 180 − 50 − 60 = 70 degrees.
4. Look for equal angles in drawings: a shared angle, a right angle, parallel lines, or two lines that cross.
5. Write corners in matching order. ABC and DEF mean A with D, B with E and C with F.
6. Then divide matching sides: 9 / 6 = 1.5, so a side of 8 becomes 8 · 1.5 = 12.

If you are stuck, write all three angles into both triangles.

## Common Misconceptions
- “One equal angle is enough.” Triangles with 50°, 60°, 70° and with 50°, 50°, 80° have different shapes.
- “I must check all three angles.” Two are enough, and the third follows.
- “Similar means equal sides.” The sides have the same ratio. They are equal only if that number is 1.
- “From 6 to 9 is 3 more, so 8 becomes 11.” Multiply instead: 9 / 6 = 1.5 and 8 · 1.5 = 12.

## Questions

```yaml
- question: "One triangle has angles of 40° and 60°, another has 40° and 80°. What do you know?"
  type: multiple-choice
  options:
    - "They are congruent."
    - "They have different shapes."
    - "They are similar."
    - "More angles must be measured."
  answer: 2
  explanation: "The third angles are 80° and 60°, so all three angles match. The size may still differ."

- question: "PQR and STU are similar, in this order. PQ = 6, QR = 8 and ST = 9. How long is TU?"
  type: multiple-choice
  options:
    - "11"
    - "12"
    - "10"
    - "6"
  answer: 1
  explanation: "PQ matches ST, so the factor is 9 / 6 = 1.5. QR matches TU, so TU = 8 · 1.5 = 12. Adding 3 gives 11, which would break the shape."

- question: "You must compare all three pairs of angles before you may say that two triangles are similar."
  type: true-false
  answer: false
  explanation: "Two pairs are enough, because the third angle is 180° minus the other two."

- question: "If two triangles are similar, their matching sides are equally long."
  type: true-false
  answer: false
  explanation: "Triangles with sides 3, 4, 5 and 6, 8, 10 are similar. Yet each side of the second is twice as long."

- question: "Why is one pair of equal angles not enough, but two pairs are?"
  type: short-answer
  answer: "With one pair, the other two angles can share the rest in many ways. With two pairs, the third angle is fixed: 180° minus both."
  explanation: "So all three angles match, and the shape is the same."
```

## Explainer

Think of a photo and a larger print of it. Every angle in the picture stays the same, and every length is multiplied by one number. Two shapes like that are called similar. They have the same shape, but not always the same size.

For triangles, the angles alone decide. Even better, you need only two pairs of equal angles. This is the AA test.

Why does the third pair follow? Call the triangles ABC and DEF. Suppose angle A equals angle D, and angle B equals angle E. Then
C = 180° − A − B
F = 180° − D − E
The same numbers are taken away from 180°, so C = F.

Where do equal angles hide? Look for a corner that two triangles share. Look for right angles, parallel lines, and two lines that cross. A line parallel to one side of a triangle cuts off a small triangle with the same angles.

Here is an example. In triangle ABC, the point D lies on AB and E lies on AC. DE is parallel to BC. You know that AD = 4, AB = 10 and DE = 6. How long is BC?

Both triangles have the angle at A.
The angles at D and at B are equal, because the lines are parallel.
So ADE and ABC are similar by AA.
The factor from the small one to the large one is 10 / 4 = 2.5.
So BC = 6 · 2.5 = 15.

Be careful not to add. From 4 to 10 is 6 more, but 6 + 6 = 12 is wrong. Similar shapes grow by multiplying.

Also keep similar apart from congruent. Congruent means the same shape and the same size. Equal angles tell you nothing about the size.

Why does this matter? You can find heights that you cannot reach. A mirror on the floor, or shadows in the sun, make two triangles with equal angles. Then one short measurement and one factor give you the long one.
