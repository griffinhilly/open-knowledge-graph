---
id: linkages-and-mechanisms
title: Linkages and Mechanisms
domain: engineering
course: engineering-principles
prerequisites:
- id: gear-ratios-and-calculations
  type: hard
- id: mechanical-advantage-quantitative
  type: soft
builds-toward:
- control-systems-intro-engineering
tags:
- linkages
- mechanisms
- four-bar
- crank
- motion-conversion
stage: abstract-reasoning
status: validated
---
# Linkages and Mechanisms

## Core Idea
A linkage is a set of stiff bars joined by pivots. It takes in one motion and gives out another: turning can become swinging or sliding. The simplest one with many uses has four bars in a loop, one of them held still. The lengths decide what each bar can do, so a change of one length changes the motion.

## How It's Best Learned
1. Cut four bars of stiff card, 2 cm longer than needed, and mark a dot 1 cm from each end.

2. The lengths from dot to dot are 10, 3, 9 and 7 cm.

3. A grown-up makes small holes at the dots. Or lay the bars on the table and hold the joints with your fingertips.

4. Join them in a loop with short knotted strings. Tape the 10 cm bar to a sheet of paper.

5. Predict: shortest + longest = 13, and the other two = 16. 13 is smaller, so the short bar can go round.

6. Turn it and watch the last bar swing.

7. Change the 3 into a 6 and predict again: 6 + 10 = 16 and 9 + 7 = 16. Now it just gets by or jams.

If you are stuck, follow one joint with your finger: circle, arc or line? You can do this alone or with a partner.

## Common Misconceptions
- “Any bars that are joined can move.” Three bars in a loop are stiff, and four can move in one way.
- “Every bar can go all the way round.” Only if shortest plus longest is less than the other two together.
- The idea that “linkages are old stuff” is wrong. Wipers, folding chairs, excavators and robot arms use them.
- “What goes in comes out.” A small move can become a large one, but with less force.
- “Scissors are a four-bar linkage.” They are two levers with one pivot.

## Questions

```yaml
- question: "A loop has bars of 3, 9, 8 and 6 cm. The 9 cm bar is held still, and the 3 cm bar is the crank beside it. What does the bar opposite the crank do?"
  type: multiple-choice
  options: ["It swings to and fro in an arc", "It goes round with the crank", "It stands still, for four bars are stiff", "It slides along a straight line"]
  answer: 0
  explanation: "3 + 9 = 12 is less than 8 + 6 = 14, so the shortest bar can turn all the way round, and the opposite one swings. For both arms to go round, the shortest bar would have to be the one held still."

- question: "Three stiff bars joined in a loop by three pivots can be used as a linkage that moves."
  type: true-false
  answer: false
  explanation: "A triangle can change its shape only if one of its bars gets longer or shorter. With four bars in the loop, it can move. That is why frames are braced with triangles and linkages are built from loops of four."

- question: "How does a car's windshield wiper convert the motor's rotary motion into the wiper's back-and-forth sweeping motion?"
  type: short-answer
  answer: "The motor turns a short crank round and round. A rod joins the crank to the wiper arm, and the arm has a fixed pivot. So each turn of the crank swings the arm to and fro once."
  explanation: "The car body is the frame, the bar that is held still. The crank, the rod and the wiper arm are the other three bars. The crank is the shortest, so it can go all the way round."
```

## Explainer
Watch a windshield wiper. Its motor turns round and round, yet the blade goes to and fro. Bars and pivots do that.

A linkage is a set of stiff bars joined by pivots. A pivot is a pin that two bars turn around. Three bars in a loop cannot move. With four, one push moves them all in one certain way.

One bar is held still and is called the frame. In a car it is the body itself. The bar that is turned all the way round is called the crank.

The lengths decide what happens. Add the shortest and the longest bar. If that is less than the other two together, some bar can go all the way round. Engineers call this the Grashof rule.

Here is a worked example: frame 10 cm, crank 3 cm, rod 9 cm and last bar 7 cm.

1. Shortest + longest = 3 + 10 = 13.
2. The other two: 9 + 7 = 16.
3. 13 is less than 16, so the 3 cm bar can turn.
4. It is the crank, beside the frame, so the last bar swings. This is called a crank and rocker. It is the wiper.
5. Now make the crank 6 cm: 6 + 10 = 16 and 9 + 7 = 16. That is just on the edge. With 6.5 cm it would be 16.5 against 16, and it would jam.

Which bar is held still matters too. Hold the shortest one, and both arms can turn all the way.

A crank, a rod and a slider change turning into straight motion, as in a sewing machine. It works the other way round in an engine, where pistons push and the shaft turns.

Nothing is free. If the far end moves five times as far, it pushes with a fifth of the force, as with a lever.
