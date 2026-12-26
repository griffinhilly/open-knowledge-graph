---
id: formal-engineering-design-cycle
title: The Formal Engineering Design Cycle
domain: engineering
course: engineering-principles
prerequisites:
- id: engineering-design-process
  type: hard
- id: variable-expressions
  type: soft
builds-toward:
- constraints-and-tradeoffs
- specifications-and-requirements
- iterative-design-process
tags:
- design-cycle
- engineering-process
- systematic-design
stage: abstract-reasoning
status: validated
---
# The Formal Engineering Design Cycle

## Core Idea
Engineers do not simply build and hope. They work in stages, and each stage leaves something written. They say the problem, list what the thing must do, compare ideas, build a trial piece and test it. The test result shows where to go back to, which is why it is called a cycle. The stages have different names in different books.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Take a small task, such as a stand that holds a book open.
2. Write the problem in one sentence: who cannot do what?
3. Write five requirements, each with a number or a clear yes or no. Mark musts and wishes.
4. Sketch three ideas. Give points and multiply by the weights, but drop what fails a must.
5. Build a trial piece from paper. Test it against the list, each time in the same way.
6. Write which stage the result sends you back to, and go around once more.

If you are stuck, read your list as a stranger. Could you test it?

## Common Misconceptions
- “A requirement can say: strong and handy.” Nobody can test that. Name a load, a time and a user.
- “The idea with most points wins.” Only if it meets every must.
- “A failed test means a bad drawing.” The cause may lie in the test, the list or the problem itself.
- “The stages are done once, in order.” People go back, skip ahead and work side by side.
- “Following the stages makes a perfect design.” There are limits of time, money and knowledge. The stages make mistakes easier to find.

## Questions

```yaml
- question: "Which line says what the stool must do, so that two people could test it and agree?"
  type: multiple-choice
  options:
    - "The stool should be very stable"
    - "The stool carries 150 kilograms"
    - "The stool should be made of beech"
    - "The stool should please children"
  answer: 1
  explanation: "A load can be tested. Stable and please are vague. Beech is a way of building it, not something it must do."

- question: "Idea A has the most points but does not fit through the door, which was a must. A should still be chosen, because the points decide."
  type: true-false
  answer: false
  explanation: "A must has to be met. Points are used only to compare the ideas that are left."

- question: "A lamp passes every test on the list, yet the users cannot switch it on with gloves. To which stage do you go back, and why?"
  type: short-answer
  answer: "To the requirements. Gloves were not on the list, so the tests could not find the trouble. Add a line, for example: can be switched on with work gloves in 3 seconds."
  explanation: "The lamp did what the list asked. The list was not complete. Talking with users earlier could have shown it."
```

## Explainer
Many people work on one thing. Each has to know what was decided and why. So engineers work in stages, and each stage leaves something written.

- Say the problem: one problem sentence.
- Set the requirements: a list of what the thing must do.
- Collect ideas: sketches.
- Choose: a table.
- Work out the details: a drawing with measures and units.
- Try it: a trial piece, called a prototype.
- Test it: test notes.

Books name and count the stages differently.

Now follow one project from start to end: a stand that holds a book open at the table. The problem is that the reader needs both hands to eat.

The list has four lines. It holds a book of 1 kilogram open (must). It folds flat to 3 centimeters (must). It costs under 5 dollars (wish). You can set it up in 10 seconds (wish).

There are three ideas: a wire stand, a wooden block with a groove and folding cardboard. The block is the most stable. But it cannot fold flat, so it fails a must and is out. The wire stand is chosen.

In the test, the stand holds the book, but the pages turn over by themselves. Go back to the requirements. “Pages stay open” was never written down. Add the line, add a clip and test again.

A failed test is a result: it says where to go back.

Units matter too. In 1999, NASA lost the Mars Climate Orbiter. One team had used English units and another metric ones. So the same number meant two different things.

No way of working makes perfect things. But the stages make mistakes easier to see, and usually earlier.

You can try the stages on a small task of your own. Write the problem in one sentence first. Then write what the thing must do, so that somebody else could test it. Sketch your ideas before you build. Test each time in the same way, and write the results down. When a test fails, ask which paper was wrong. Then go back to that stage.
