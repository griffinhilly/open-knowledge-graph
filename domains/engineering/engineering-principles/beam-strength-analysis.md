---
id: beam-strength-analysis
title: Beam Strength and Deflection
domain: engineering
course: engineering-principles
prerequisites:
- id: tension-and-compression-engineering
  type: hard
- id: load-distribution-structures
  type: hard
- id: one-step-equations
  type: hard
- id: ratios
  type: soft
builds-toward:
- truss-design-principles
- factor-of-safety
tags:
- beams
- bending
- deflection
- cross-section
- moment-of-inertia
stage: abstract-reasoning
status: validated
---
# Beam Strength and Deflection

## Core Idea
A loaded beam on two supports sags: its top is pressed and its bottom is pulled. Near the middle line, little happens. So material far from that line does most of the work, which is the trick of the I-beam. Height counts most: twice as high, with the same width, means eight times as stiff. Length counts just as strongly, but against you: twice as long, with the same load in the middle, sags eight times as much.

## How It's Best Learned
1. Cut a strip of thin card, 4 cm wide and 26 cm long.

2. Fold up 0.5 cm along both long sides, like a gutter.

3. Lay it across a gap of 10 cm between two equal, low stacks of books.

4. Put 6 coins in the middle and measure how far it sinks.

5. Predict the sag for a gap of 20 cm, then measure.

6. Make a second strip with 1 cm folded up. It is the same card, but with more height.

7. Write a table: gap, fold and sag.

If you are stuck, change only one thing at a time. You can do this alone or with a partner.

Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “Twice as long, twice the sag.” It sags eight times as much, with the same load in the middle.
- “More material is always better.” It has to sit far from the middle line.
- The idea that “a solid bar beats a pipe” fails if both weigh the same.
- “It does not break, so all is well.” It can still sag too much, because strength and stiffness are two questions.
- “A beam is only pressed.” Its top is pressed and its bottom is pulled.

## Questions

```yaml
- question: "An I-beam and a flat, solid bar weigh the same and are of the same steel. Why does the I-beam sag less?"
  type: multiple-choice
  options: ["It has more steel than the bar, all in all", "Its thin web in the middle carries most of the load", "Most of its steel sits far from the middle line", "Its shape turns the bending into a pure pull"]
  answer: 2
  explanation: "Near the middle line steel is hardly pressed or pulled. At the top and the bottom it works most, and there the I-beam has it. The weight is the same, so there is not more steel. It still bends: pressed on top, pulled below."

- question: "A beam lies on two supports with a load in its middle. If the span is doubled, it sags 8 times as much."
  type: true-false
  answer: true
  explanation: "Length counts three times for the sag: 2 × 2 × 2 = 8. The load that it can hold before it breaks follows another rule and falls to about half."

- question: "Hold a ruler flat and try to bend it, then turn it on edge and try again. Why is it so much stiffer on edge?"
  type: short-answer
  answer: "On its edge the ruler is much higher. So more of its material lies far from the neutral axis, where it works hard. Stiffness goes with width × height × height × height, so height counts far more than width."
  explanation: "It is the same ruler with the same plastic. Say it is 3 cm wide and 0.3 cm thick. On its edge it is 10 times as high and a tenth as wide: 1,000 ÷ 10 = 100 times as stiff."
```

## Explainer
Lay a plastic ruler flat across a gap, and it bends at a light touch. Stand it on its edge, and it hardly moves. The plastic is the same. Only the height has changed.

When a beam sags, its top gets a little shorter and its bottom a little longer. So the top is pressed and the bottom is pulled. Between them runs a line where nothing changes. It is called the neutral axis. Material near it does little. Material far from it works hard.

Stiffness means how little a beam sags. For a solid beam the rule is: stiffness goes with width × height × height × height.

Here is a worked example, a plank of 4 cm by 12 cm.

1. Flat, the width is 12 and the height 4: 12 × 4 × 4 × 4 = 768.
2. On its edge, the width is 4 and the height 12: 4 × 12 × 12 × 12 = 6,912.
3. 6,912 ÷ 768 = 9. It is nine times as stiff, with the same wood.
4. What if a beam gets twice as high with the same width? Then 2 × 2 × 2 = 8 times as stiff.
5. With the same amount of wood, twice as high and half as wide, it is 8 ÷ 2 = 4 times as stiff.

Length works against you in the same way. With twice the span and the same load in the middle, it sags eight times as much.

But that is stiffness. How much a beam can hold before it breaks follows another rule. Twice as high holds four times as much, and twice as long holds about half.

Engineers check both. A floor may be strong enough and still bounce. So rules often limit the sag to about 1/360 of the span.

An I-beam puts the steel at the top and the bottom and joins the two with a thin web. A pipe does the same in the round.
