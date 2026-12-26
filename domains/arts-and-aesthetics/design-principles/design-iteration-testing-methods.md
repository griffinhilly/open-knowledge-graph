---
id: design-iteration-testing-methods
title: Design Iteration and Testing Methods
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: design-process-and-iteration
  type: hard
- id: design-critique-and-feedback
  type: soft
builds-toward:
- user-centered-design-thinking
- user-experience-fundamentals
tags:
- testing
- iteration
- feedback
- validation
stage: abstract-reasoning
status: validated
---

# Design Iteration and Testing Methods

## Core Idea
Testing means finding out how your design works for people, not whether they like it. A talk about the draft, a check by rules, watching people at a task and counting in real use answer different questions. For many questions a rough paper version is enough. People take part only if they agree, and they may stop at any time. Then you change something and test again with new people.

## How It's Best Learned
1. Write your question: how many, or why?
2. Make the roughest piece that can answer it, such as three sheets of paper.
3. Write a task without the words that stand on the buttons.
4. Ask someone you know to help. Say that you test the paper and that they may stop.
5. Watch, say nothing and write down what they do.
6. Change the worst thing.
7. Test with a new person.

If you are stuck, or have no tester today, do the task yourself tomorrow. Read only what is there on the sheets.

## Common Misconceptions
- “If they say it is good, it works.” Look at what they do.
- “More people are always needed.” For finding troubles, a few people in several rounds go far; for counting small differences you need very many.
- “A and B: the higher number wins.” With small numbers it may be chance.
- “I should help when they get stuck.” That is the moment you came to see.
- “The user did it wrong.” The design let it happen.

## Questions

```yaml
- question: "You have a rough sketch of an app. What is the best first test?"
  type: multiple-choice
  options:
    - "show two finished versions to thousands of people"
    - "let people try it on paper with a small task"
    - "wait until it is on every phone"
    - "count the visitors of last month"
  answer: 1
  explanation: "A rough piece can already show whether people understand the idea. Counting needs a finished thing."

- question: "Five testers say “easy”. All five read step 3 twice, and two do not finish. What do you change first?"
  type: multiple-choice
  options:
    - "nothing, for they liked it"
    - "the choice of testers"
    - "step 3"
    - "the color of the page"
  answer: 2
  explanation: "What they did shows the trouble. Kind words do not make it go away."

- question: "A mistake found on paper usually costs less to mend than one found in the finished thing."
  type: true-false
  answer: true
  explanation: "A sheet is redrawn in a minute. A finished thing has to be taken apart."

- question: "To find troubles in a design, you always need hundreds of testers."
  type: true-false
  answer: false
  explanation: "A few people already meet the worst ones; test, mend and test again. Hundreds are needed when you want to count small differences."

- question: "You want to watch a neighbor try your paper app. Write two things you tell them first, and one thing you must not say during the test."
  type: short-answer
  answer: "For example: “I am testing the paper, not you. You may stop at any time.” During the test I do not say where to press."
  explanation: "They agree freely, and help would hide the very trouble you want to find."
```

## Explainer

You ask, “Do you like my sign?” Everyone says yes, and then walks past the door it points to. Testing means finding out how a design works for people.

There are four ways, and each answers its own question. In a **critique**, people who know design talk about the draft: what seems weak? A **check by rules** goes through a list of rules of thumb: which rule is broken? A **usability test** means watching people try a task: where do they get stuck, and why? **Counting in real use** shows what happens, and how often.

Here is one test from start to end. You draw a library app on paper. The task is, “You want to keep a book one more week.” Three people try it. Two of them look under “My books” and stop at a button called “Extension”. Your finding: 2 of 3 stop at that word. You change it to “Keep longer” and test with three new people. All of them find it. You may say that these three found it. You may not say that everybody will.

Before you start, say what the test is for and ask for a yes. Say that the person may stop at any time without a reason. Put no names or faces in your notes. A child needs a parent’s yes and their own.

In an **A/B test**, chance decides who sees version A and who sees B. Only one thing differs. You fix what to count before you start, and both run at the same time. It tells you which did better, not why. Small numbers can fool you.

You may hear that five testers find 85 percent of problems. That is an average by Jakob Nielsen for users of one kind. Very different groups need testers of their own. Include people with low vision, people who use a screen reader and people with one hand free.
