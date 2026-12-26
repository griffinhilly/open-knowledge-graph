---
id: failure-analysis-engineering
title: Failure Analysis in Engineering
domain: engineering
course: engineering-principles
prerequisites:
- id: iterative-design-process
  type: hard
- id: specifications-and-requirements
  type: hard
- id: constraints-and-tradeoffs
  type: soft
builds-toward:
- engineering-failures-and-lessons
- factor-of-safety
tags:
- failure-analysis
- root-cause
- forensic-engineering
- reliability
stage: abstract-reasoning
status: validated
---
# Failure Analysis in Engineering

## Core Idea
When something breaks, engineers treat it as evidence and ask why. What you see, such as a crack, is the symptom. The deepest reason that somebody can change is the root cause. Reasons can lie in the design, the material, the making, the use or the care, and often in several at once. The aim is to stop the next failure, not to find somebody to blame.

## How It's Best Learned
1. Cut two equal strips of tissue paper, 2 cm wide and 15 cm long.

2. Make a small snip in the side of one strip.

3. Guess where each will tear.

4. Lay them on the table and pull slowly at both ends.

5. Look at the torn edges before you touch them again, and draw them.

6. Write what you saw, a possible reason and a clue that speaks against it.

7. Ask why three times. Why there? Why did the pull gather at the snip? Why was the snip there?

8. Change one thing, for example to a round notch, and try again.

If you are stuck, write only what a photograph would show. That is the symptom, and the reason comes after it.

Use only paper, and do not load or break anything heavy. You can do this alone or with a partner.

## Common Misconceptions
- “Something broke, so somebody was careless.” Sometimes nobody could have known. Around 1950 engineers knew that repeated loads can crack metal, but good ways to test a whole airplane cabin for it were still missing.
- “The crack is the cause.” It is the symptom, so ask why it began there.
- The advice to “clean it up first” loses evidence. Dirt, rust and marks on the break are clues.
- “One part failed, so the whole idea is bad.” Often one joint, one batch or one kind of use is to blame.
- “We only need to look when there was a disaster.” Small failures and near misses are the cheapest teachers.
- “It is repaired, so we are done.” Others of the same kind may fail next.

## Questions

```yaml
- question: "A steel beam in a building cracked after 10 years. The building has been cleared. What is the best next step?"
  type: multiple-choice
  options: ["Put in a new beam and take the old one to the scrap yard", "Find out which company put in the beam, and send a bill", "Study the crack closely: where and how did it begin?", "Paint the crack so that no water can get into it"]
  answer: 2
  explanation: "The crack itself is the best witness. Scrapping or painting it destroys the evidence. A bill may come later, but it does not say why the beam cracked."

- question: "If an engineer finds the root cause of a failure, they should fix that one product and move on."
  type: true-false
  answer: false
  explanation: "The cause found in one part may sit in all parts of that kind. So the plan, the making or the inspections are changed for all of them, not only for the broken one."

- question: "What is the difference between the symptom of a failure and its root cause?"
  type: short-answer
  answer: "The symptom is what you see, such as a crack, a leak or a fall. The root cause is the deepest reason that somebody can change, such as a sharp corner in the plan. If only the symptom is repaired, the failure will likely come back."
  explanation: "Say a beam cracks because a machine shakes it all day. The crack is the symptom, and the shaking is the reason. A new beam alone would crack again. Stopping the shaking helps for good."
```

## Explainer
A bracket under a shelf breaks. You could buy a new one and forget it. Or you could ask what the broken one can tell you.

Step 1: save the evidence. Do not clean it, and do not fit the pieces together. Take pictures.

Step 2: collect the story. How old is it? What load did it carry? What was the weather? What was repaired?

Step 3: look at the break. Fine lines like the rings of a shell mean that a crack grew slowly under many loads. This is called fatigue. A rough break all over, with bending, means one load that was too large.

Step 4: list possible causes in design, material, making, use and care. For each, look for the clue that speaks against it.

Here is a made-up worked example. A shelf bracket broke after three years.

1. Seen: a crack with fine lines, starting at a sharp inside corner.
2. The load book shows never more than 10 kg, and the bracket is made for 20 kg. So one overload does not fit.
3. Fine lines fit fatigue. The door beside the shelf slams some 30 times a day. That is 30 × 365 × 3 = 32,850 small shakes.
4. Why there? The sharp corner gathers the force.
5. Test: shake two equal brackets, one with a sharp corner and one with a round corner. If the sharp one cracks first, the idea stands.

The root cause is the sharp corner in the drawing. The fix is a round corner on every bracket of that kind, and a look at those already sold.

Here is a real case. Two Comet airliners were lost in 1954, and all on board died. Investigators put a cabin into a water tank and loaded it with pressure again and again, until it cracked. Since then such cabins are tested with repeated loads.

The aim is prevention, so tell others what you found.
