---
id: iterative-design-process
title: Iterative Design and Continuous Improvement
domain: engineering
course: engineering-principles
prerequisites:
- id: formal-engineering-design-cycle
  type: hard
- id: specifications-and-requirements
  type: hard
builds-toward:
- failure-analysis-engineering
tags:
- iteration
- improvement
- prototyping
- testing
- feedback-loop
stage: abstract-reasoning
status: validated
---
# Iterative Design and Continuous Improvement

## Core Idea
Hardly anything works well the first time. So you build something rough, test it, change one thing and test again. Each round answers one question, and this way of working in rounds is called iteration. You stop when the goal is reached or when the next round is not worth its cost.

## How It's Best Learned
1. Write a goal with a number: a paper plane that flies 6 m in all three tries.

2. Fold version 1 in five minutes.

3. Throw it three times from the same spot and write down all three.

4. Change one thing: put a paper clip at the nose.

5. Throw three times again and compare the middle results.

6. Is it worse? Go back and change something else.

If you are stuck because two things have changed, undo one.

Throw away from faces and stay on the floor. You can do this alone or with a partner.

## Common Misconceptions
- “Trying again means starting from zero.” You keep the best version and change one thing.
- “A failed test is lost time.” It tells you what does not work.
- People say “The more rounds the better”, but that holds only while each one answers a question.
- “You stop when it is perfect.” You stop when the goal is met.
- “If it worked once, it works.” Once can be luck.

## Questions

```yaml
- question: "A team changes the wheels and the axle of a model car at once. It gets faster. What do they know?"
  type: multiple-choice
  options: ["The new wheels made it faster, for wheels matter most.", "The new axle made it faster.", "One of the two changes helped, or both.", "Nothing was gained by it."]
  answer: 2
  explanation: "With two changes at once you cannot tell which one did it. Undo one and test again."

- question: "A lunch box has to keep food cool for 5 hours. Version 3 does so every time. The team should go on until nothing can be improved."
  type: true-false
  answer: false
  explanation: "The goal is met. Each further round costs time and money and brings less and less."

- question: "Why do early iterations of a design typically show larger improvements than later ones?"
  type: short-answer
  answer: "Early iterations fix the biggest, most obvious problems, which produce large performance gains. Later iterations address smaller, subtler issues, so each improvement is smaller. This pattern of diminishing returns is natural in optimization."
  explanation: "The biggest problems are easiest to identify and fix. Once major issues are resolved, remaining improvements require more effort for less gain. This is why engineers set target requirements rather than pursuing infinite improvement."
```

## Explainer
In 1901 two brothers from Dayton, Ohio, tested a glider at Kitty Hawk, North Carolina. A glider is a plane without a motor. Theirs lifted only a third of what the printed tables promised. What now?

Wilbur and Orville Wright did not just build a bigger one. At home they made a wind tunnel, a box with a fan that blows air past a model. In it they tested one to two hundred small wings, changing one thing at a time.

In 1902 the glider built on these numbers flew well. On December 17, 1903, they flew with a motor. The first flight went about 120 feet. The last one went 852 feet in 59 seconds.

Their pattern was: set a goal, build, test, read the result, make one change and test again. This is called iteration.

Try it with a paper plane. The goal is 6 m in all three tries.

1. Version 1 flies 3, 4 and 3 m.
2. With a clip at the nose it flies 5, 6 and 5 m.
3. With two clips it flies 6, 7 and 6 m. The goal is met.
4. With three clips it flies 4, 3 and 4 m. That is too many.
5. Go back to two clips and stop.

Why one change at a time? If you change two things, you do not know which one helped.

The early rounds usually bring the most, because you find the big mistakes first. Later steps bring little, yet each costs as much as before. So a good designer also asks whether the next round is worth it.
