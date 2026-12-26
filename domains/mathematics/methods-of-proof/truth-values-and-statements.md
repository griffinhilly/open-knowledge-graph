---
id: truth-values-and-statements
title: Truth Values and Statements
domain: mathematics
course: methods-of-proof
prerequisites: []
builds-toward:
- logical-connectives-and-operators
- truth-tables-and-evaluation
- conditional-implication-statements
tags:
- logic
- statements
- foundations
stage: formal-systems
status: validated
---

# Truth Values and Statements

## Core Idea
A statement is a declarative sentence that is either true or false, but not both. False statements are statements too, and so are those whose truth value nobody knows yet. “x + 3 = 7” is no statement as long as x is free. It becomes one when you put in a number, or when you say “for all x” or “there is an x with”.

## How It's Best Learned
1. Copy ten sentences from a textbook page and sort them: true, false, open (it depends on a free letter) or no claim.
2. To test for a claim, put “it is true that” in front and see whether it makes sense.
3. To test for an open sentence, put in two values. If the truth value changes, a letter is free.
4. Make four sentences out of x² = x + 2: with x = 2, with x = 3, with “for all integers x” and with “there is an integer x with”. Give each its truth value. You should get true, false, false, true.

If you are stuck on a “for all” sentence, look for one value that breaks it.

## Common Misconceptions
- “A false sentence is not a statement.” 5 > 10 is a statement. Its truth value is false.
- “Nobody knows whether it is true, so it is no statement.” Goldbach’s conjecture is a statement; its value is not known yet.
- “x + 3 = 7 is a statement, because it is an equation.” x is free. The sentence is true for 4 and false for 5.
- “‘Let n be even’ or ‘solve for x’ is true or false.” Both claim nothing.
- “One example proves a sentence with ‘for all’.” One example proves a “there is” sentence. One counterexample refutes a “for all” sentence.

## Questions

```yaml
- question: "Which of the following is a mathematical statement?"
  type: multiple-choice
  options:
    - "Solve for x in the equation x + 5 = 12"
    - "Is 17 a prime number?"
    - "The square root of two is a fraction"
    - "x + 3 = 7"
  answer: 2
  explanation: "“The square root of two is a fraction” claims something, and the claim is false. That is enough for a statement. “Solve for x …” is an order, and “Is 17 a prime number?” is a question. x + 3 = 7 is an open sentence: true for x = 4 and false for x = 5, so it has no single truth value."

- question: "What happens to the open sentence x > 0 when you put in −3 for x?"
  type: multiple-choice
  options:
    - "It stays open, because a value may still change"
    - "It becomes a false statement"
    - "It becomes an order to replace x"
    - "It is no longer a statement, because it is false"
  answer: 1
  explanation: "“−3 > 0” has a definite truth value, false. So it is a statement. Putting in a value removes the free letter; nothing is left that could change. False sentences are statements as well."

- question: "A false sentence is not a mathematical statement — it must be true to count as a statement."
  type: true-false
  answer: false
  explanation: "This is one of the most common misconceptions about statements. A statement is defined by its *capacity* to have a truth value, not by the value itself. '5 > 10' is a perfectly good mathematical statement — it is simply false. '2 + 2 = 5' is a statement; it is false. The truth value of a statement can be true or false; what disqualifies a sentence from being a statement is being a question, command, or open sentence — not being false."

- question: "The sentence 'For all integers x, x + 3 = 7' is a statement."
  type: true-false
  answer: true
  explanation: "Binding the variable x with the universal quantifier 'for all integers x' converts the predicate 'x + 3 = 7' into a statement. The statement has a definite truth value: it is false (it fails for x = 1, 2, 3, and almost every other integer). The key is that the quantifier removes the dependence on a free variable — nothing is unspecified, so the sentence is either true or false. This is one of the two ways (the other being substitution) to turn a predicate into a statement."

- question: "Why is 'x + 3 = 7' not a statement on its own, but 'for all integers x, x + 3 = 7' is a statement? What changes?"
  type: short-answer
  answer: "The open sentence 'x + 3 = 7' contains a free variable x — its truth depends on what x is, so it has no single truth value and is therefore a predicate, not a statement. The universal quantifier 'for all integers x' binds the variable, removing the dependence on any particular value. The result has a definite truth value (false — since it fails for x = 1, among others), making it a genuine statement."
  explanation: "The distinction between predicates and statements is foundational to all of logic. Proofs consist of statements — sentences with definite truth values. A predicate like 'x + 3 = 7' is a function from values to truth values, not a truth value itself. Quantifiers (for all, there exists) convert predicates into statements by either ranging over all possible values or asserting the existence of one that satisfies the condition. Understanding this is the prerequisite for working with quantified logic, the main language of mathematical proof."
```

## Explainer

Mathematics runs on claims that are either true or false. Before you can reason about numbers, sets, functions, or proofs, you need a precise notion of what kinds of sentences can even have a truth value. A **statement** (also called a **proposition**) is a declarative sentence that is, in principle, either true or false — no other possibility exists. "Seven is prime" is a statement; it is true. "The square root of two is rational" is a statement; it is false. "What is the value of x?" is a question, not a statement — it cannot be true or false.

That every statement has exactly one **truth value**, true or false, is called the **principle of bivalence**. Classical logic, the logic of most of mathematics, rests on it. Two laws go with it: “P or not P” always holds (the law of the excluded middle), and “P and not P” never does. This is why you may prove P by showing that “not P” leads to a contradiction. Constructive mathematics does without the excluded middle: there, “P or not P” may be claimed only when one of the two has been shown.

Not every sentence in ordinary language qualifies. Commands ("Compute the integral") and questions ("Is 17 prime?") have no truth value. Open sentences like "x + 3 = 7" depend on the variable x — they become true or false only once x is specified or quantified. These are called **predicates**, and they become statements when the variable is either substituted with a specific value ("5 + 3 = 7" is false) or bound by a quantifier ("For all x, x + 3 = 7" is a statement — a false one). Recognizing this distinction between statements and predicates is the first step toward working with quantifiers, which will drive nearly all of proof logic.

**A worked example.** Take the open sentence x² ≥ x. Step 1: put in x = 3. “9 ≥ 3” is a true statement. Step 2: put in x = 1/2. “1/4 ≥ 1/2” is a false statement. Step 3: bind x with “for all real numbers x”. One counterexample is enough, and step 2 has it: the statement is false. Step 4: bind x with “there is a real number x with”. One example is enough, and step 1 has it: true. Step 5: change the stock to “for all integers x”. Now 1/2 is no longer allowed. For 0 and 1 both sides are equal, and for every other integer the square is larger: true. The same signs are true in one setting and false in another.

**Where this stops.** Not everything that looks like a claim can be true or false. “This sentence is false” is false if it is true, and true if it is false. And a truth value may exist without anyone knowing it: nobody has yet proved or refuted that every even number from 4 up is the sum of two primes.
