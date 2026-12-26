---
id: testing-and-improving
title: Testing and Improving
domain: engineering
course: design-and-build
prerequisites:
- id: building-prototypes
  type: hard
- id: engineering-design-process
  type: soft
builds-toward:
- combining-simple-machines
- materials-and-strength-testing
tags:
- engineering
- design-process
- testing
- iteration
stage: concrete-operations
status: validated
---
# Testing and Improving

## Core Idea
**Testing** means: try it out and see whether it meets the goal. Set the goal before. **Improving** means: look where it failed, change one thing, and run the same test again. Then you know whether that change helped. Go round until the goal is met. Every round tells you something, also one that goes wrong.

## How It's Best Learned
1. Make a paper spinner from a strip two fingers wide. Cut it from the top to the middle, fold one half to the front and one to the back, and clip the lower end.
2. Set a goal: it lands on a sheet of paper. Then a number: how many of five drops?
3. With feet on the floor and arm up, let go. Write down five results.
4. Look: how does it miss?
5. Write one sentence: I change ..., because ... "Make it better" is only a wish: say what your hands will do. Change only that.
6. Do the same five drops again. Better, worse or too close to tell?
7. Keep the better one and go round again.

Stuck? Ask: what exactly went wrong, and where?

Use no chair, no stairs and no window. The paper clip is a choking risk for a child under 3 or one who mouths things. Use blunt scissors, sitting down.

## Common Misconceptions
- If something fails, start over from scratch. (Most of the time, you only need to change one or two things. Starting over wastes the good parts of your design.)
- Testing means just trying it once to see if it works. (Good testing means testing multiple times, testing specific features, and measuring results — not just a single pass/fail check.)
- The wrong idea: a good builder gets it right at once. Right: that happens now and then, but nobody counts on it. Going round several times is the normal way.
- Improving means changing everything. (Good improvement is targeted — change one thing at a time so you know what actually helped.)

## Questions

```yaml
- question: "Your paper bridge holds 15 coins and folds in the middle each time. The goal is 30. What is the best next step?"
  type: multiple-choice
  options: ["Build a completely different bridge", "Lay on the 30 coins all at once", "Stiffen the middle, then test again", "Change paper, folds and length together"]
  answer: 2
  explanation: "The test shows where it is weak. Change that one thing, and the next test tells you whether it helped."

- question: "When improving a design, you should change as many things as possible at once to save time."
  type: true-false
  answer: false
  explanation: "If you change five things at once and the design gets better, you do not know which change helped — and some of the changes might have actually made things worse but were hidden by the one good change. Change one thing at a time, test, and see the effect. This is slower per round but much faster overall because you learn what actually works."

- question: "Why is it important to write down your test results instead of just remembering them?"
  type: short-answer
  answer: "Written records let you compare results across multiple tests accurately. Memory is unreliable — you might forget how the first version performed by the time you are testing the third version. Written data helps you see whether each change actually improved the design."
  explanation: "Engineering is evidence-based. Without written records, you are relying on feelings and impressions, which can be misleading. A simple table showing 'version 1 held 15 pennies, version 2 held 22 pennies, version 3 held 31 pennies' tells a clear story of improvement that memory alone cannot provide."
```

## Explainer
You have built a first model. Does it work? Find out in five steps.

1. **Goal:** say before the test what counts as good: it lands on the sheet 5 times out of 5.
2. **Bet:** write what you think will happen.
3. **Test:** the same way each time, several goes, and write each one down.
4. **Look:** where did it bend, tip or slip? The place tells you what to mend.
5. **Change** one thing, and test again.

Why only one? If you change paper, folds and length together and it gets better, you do not know which one helped. One of them may even have done harm.

Here is an example with the spinner. Round 1: 1 of 5 drops lands on the sheet, and it drifts to the left. Round 2: the clip is set straight, 3 of 5. Round 3: both wings are folded at the same height, 5 of 5. The goal is met.

Be careful with luck: 3 and 4 of 5 are nearly the same, and three goes tell more than one. A round that goes worse is useful too: undo it and write it down.

Going round like this is called **iteration**. The Wright brothers did it with small wings in a wind box and changed one thing from wing to wing.
