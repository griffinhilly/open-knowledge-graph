---
id: true-and-false-statements
title: True and False Statements
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: recognizing-patterns
  type: soft
builds-toward:
- if-then-statements
- negation-logic-intro
- and-or-everyday
- all-some-none
- propositional-logic-introduction
tags:
- logic
- truth
- statements
- foundational
stage: concrete-operations
status: validated
---

# True and False Statements

## Core Idea
A statement is a sentence that is either true or false — not both, and not neither. "A triangle has three sides" is a true statement. "The sun is cold" is a false statement. "Is it raining?" is not a statement (it is a question). "Wow!" is not a statement (it is an exclamation). Learning to distinguish statements from non-statements, and true statements from false ones, is the first step in logical thinking. Logic is built entirely on the idea that statements have definite truth values.

## How It's Best Learned
1. Read a sentence and ask: Does it claim something? "A triangle has three sides" does.
2. Put "It is true that" in front to test it. "It is true that a week has ten days" makes a sentence, so it is a false statement. "It is true that close the door" does not.
3. Sort ten sentences into three piles: true statement, false statement, no statement (questions, orders, greetings and cheers).
4. One penguin is enough to show that "All birds can fly" is false.
5. Mend it with one word: some birds can fly.
6. Try "It is raining". Write where and when, and it stays true or false.
7. Nobody has to know the answer. "The number of spoons in the drawer is even" is true or false before you count. Keep knives out of the drawer count, and have a grown-up look first.
8. "Soup is better than salad" has no answer that holds for everyone, so logic leaves it aside. "Mia says that she likes soup best" can be checked. Language lessons may call an opinion a statement too. Here the word is narrower.

If you are stuck, ask whether somebody could sensibly say "That is wrong". If so, it is a statement.

## Common Misconceptions
- You think a false statement is no statement. 2 + 2 = 5 claims something, and the claim is wrong.
- You answer a question and call it true. "Is 7 more than 3?" asks. "7 is more than 3" claims.
- You go by the mark at the end. "Fish live in water!" is a statement, with or without the exclamation mark.
- You think that what nobody knows is neither. You may not know how many beans are in the jar, but "There are more than 100" is true or false all the same.
- You take an opinion for a fact because you feel sure. Ask whether two people who know everything about it could still disagree.
- You take often for always. "All birds can fly" is false because of one penguin.

## Questions

```yaml
- question: "Which of the following is a statement?"
  type: multiple-choice
  options:
    - "'What time is it?' — a question about time"
    - "'Please sit down' — a polite instruction"
    - "'7 is greater than 3' — a claim to check"
    - "'Hooray!' — an expression of excitement"
  answer: 2
  explanation: "A statement is a sentence that is either true or false. '7 is greater than 3' is a statement — it makes a claim that can be checked (and it happens to be true). A question asks for information, a command gives an instruction, and an exclamation expresses emotion. None of those are true or false, so none are statements in the logical sense."

- question: "The sentence '2 + 2 = 5' is not a statement because it is wrong."
  type: true-false
  answer: false
  explanation: "Being wrong does not disqualify a sentence from being a statement. '2 + 2 = 5' is a statement — it makes a definite claim that can be evaluated as true or false. It happens to be false. In logic, true statements and false statements are both statements. What matters is not whether the statement is correct, but whether it is the kind of sentence that CAN be true or false."

- question: "An opinion like 'chocolate ice cream is the best flavor' is a true-or-false statement."
  type: true-false
  answer: false
  explanation: "Opinions depend on personal preference and do not have a single definite truth value. People can know all the same facts about chocolate and still choose another flavor. Logic works with claims that are true or false for everyone. In language lessons such a sentence may still be called a statement.  Factual claims like 'cocoa is made from the beans of a tree' are statements because they can be verified."

- question: "Why is it important in logic that every statement must be either true or false, with no middle ground?"
  type: short-answer
  answer: "Because logical reasoning depends on being able to evaluate whether claims are true or false. If a statement could be 'sort of true' or 'maybe false,' you could not build reliable arguments from it. The rule that every statement is true or false is called bivalence. With it, joining statements by and, or, not, if-then always gives a clear result."
  explanation: "It is close to an old law of logic, the law of excluded middle: a statement or its opposite must hold. While there are advanced logical systems that relax this requirement, classical logic — and the everyday reasoning students are learning — is built on the assumption that statements have definite truth values."
```

## Explainer

Before you can reason logically, you need to know what logic works with. The answer is **statements** — sentences that are either true or false. Not questions, not commands, not exclamations. Statements.

"The Earth orbits the Sun" is a statement — it is true. "A week has ten days" is a statement — it is false. "What is your name?" is NOT a statement — it is a question, and questions are neither true nor false. "Sit down, please" is NOT a statement — it is a command. "Wow, that is amazing!" is NOT a statement — it is an exclamation. The key test is: **does this sentence claim something that is either true or false?** If yes, it is a statement, even if nobody knows yet which of the two. If no, it is not.

Here is something that surprises many students: **false statements are still statements**. The sentence "2 + 2 = 5" is wrong, but it is still a statement. It makes a clear claim that can be checked. It just happens to fail the check. In logic, being false is not a disqualification — it is a classification. Every statement has a **truth value**: true or false. That truth value is what logic operates on.

One tricky case: opinions. Is "pizza is the best food" a statement? In everyday conversation, people say "that is true!" But in logic, this sentence does not have a definite truth value — it depends on who you ask. Logic works with claims that can be objectively evaluated, like "this pizza has cheese on it" (look and see) or "pizza was invented in the year 1000" (can be looked up). Separating factual claims from opinions is part of learning to think logically.

This idea — that statements are true or false, and everything in logic starts from there — is the foundation of all the logical reasoning you will learn next. When you study "if-then" statements, "and" and "or," and negation, every one of those operations takes statements as input and produces statements as output. Getting clear on what a statement is will make everything else easier.
