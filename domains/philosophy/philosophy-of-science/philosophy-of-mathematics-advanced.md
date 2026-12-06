---
id: philosophy-of-mathematics-advanced
title: "Philosophy of Mathematics: Advanced Topics"
domain: philosophy
course: philosophy-of-science
prerequisites:
- id: abstract-entities-platonism
  type: soft
builds-toward: []
tags:
- mathematics
- platonism
- nominalism
- ontology
stage: advanced
status: validated
---

# Philosophy of Mathematics: Advanced Topics

## Core Idea
Advanced philosophy of mathematics addresses sophisticated questions about mathematical ontology and epistemology: Do abstract mathematical objects (numbers, sets, functions) exist independently of minds? If so, how could we know about them (the access problem, usually credited to Benacerraf; Gödel's appeal to mathematical intuition is one proposed answer)? What is the relationship between pure mathematics and physical reality? The field encompasses Platonism (mathematics describes abstract realm), nominalism (mathematics is useful fiction), structuralism (mathematics concerns abstract structures), and constructivism (mathematics is mental construction). It addresses incompleteness theorems, the applicability of mathematics to physical science, and the foundations of set theory.

## How It's Best Learned
Read Paul Benacerraf's two papers in order: "What Numbers Could Not Be" motivates structuralism, and "Mathematical Truth" poses the access problem for Platonism. Work out the Zermelo and von Neumann definitions of the numbers 0 to 3 by hand and check whether 1 is a member of 3 on each. Then compare Hartry Field's reply to the indispensability argument.

## Common Misconceptions
- Gödel's incompleteness theorems show that some mathematical truths can never be proved by anyone. (The first theorem says that every consistent, effectively axiomatized theory containing enough arithmetic leaves some sentence of its language undecided. That sentence can be proved in a stronger theory, which then has undecided sentences of its own.)
- Nominalists think mathematicians are making mistakes and should change what they do. (Fictionalists such as Hartry Field hold that sentences asserting that numbers exist are literally false, yet they leave mathematical practice alone. Field argues that mathematics can be useful without being true: adding it to a theory about physical things yields no conclusions about physical things that the theory did not already imply, and it makes those conclusions easier to derive.)
- Structuralism says that numbers are particular sets. (Structuralists hold that a number is a position in a structure, with no nature beyond its relations to other positions. Benacerraf's point that several set-theoretic definitions of the numbers work equally well is a main motivation.)
- Constructivists reject infinity and most of mathematics. (Intuitionists such as Brouwer accept potentially infinite processes, and much of analysis has been rebuilt on constructive lines. Their best-known departure is logical: they reject the law of excluded middle as a general law for infinite domains, so proving that something exists requires a way to construct it.)

## Questions

```yaml
- question: "In Zermelo's definition of the natural numbers, 3 = {2}; in von Neumann's, 3 = {0, 1, 2}. So 1 is a member of 3 on one definition but not on the other, yet both support all of arithmetic. What did Benacerraf conclude?"
  type: multiple-choice
  options:
    - "Von Neumann's definition is the correct one, since it is the standard choice in set theory"
    - "Numbers cannot be identified with any particular sets; arithmetic concerns only the structure they share"
    - "Arithmetic is inconsistent, since it allows two incompatible answers to one question"
    - "Numbers are mental constructions, so their set-theoretic form is up to each mathematician"
  answer: 1
  explanation: "Benacerraf argued that nothing in arithmetic decides between the two definitions, and nothing else could make one of them the true account of what numbers are. Since a number cannot be two different sets, numbers are not sets at all; he went further and denied that numbers are objects. What matters to arithmetic is the structure that every such progression shares, a conclusion that pointed toward structuralism. Being standard does not make von Neumann's version the fact of the matter, and whether 1 is a member of 3 is not an arithmetical question, so no inconsistency follows."

- question: "The Quine-Putnam indispensability argument says we should believe in mathematical objects because our best scientific theories cannot do without them. How did Hartry Field respond?"
  type: multiple-choice
  options:
    - "He accepted the argument and concluded that numbers exist as abstract objects"
    - "He argued that scientific theories are false, so their commitments carry no weight"
    - "He argued that mathematics is known by a special faculty of intuition, not through science"
    - "He reformulated Newtonian gravitation without numbers and argued that mathematics is useful without being true"
  answer: 3
  explanation: "In Science Without Numbers, Field gave a nominalistic version of Newtonian gravitational theory that quantifies over space-time points and regions instead of numbers. He argued that mathematics is conservative: adding it to a nominalistic theory yields no nominalistic conclusions that the theory did not already imply, so mathematics serves as a convenient shortcut that need not be true. Critics question whether the program extends to quantum mechanics and whether space-time points are acceptable to a nominalist."

- question: "Gödel's first incompleteness theorem shows that there is a single arithmetical sentence that is true but cannot be proved in any consistent formal system."
  type: true-false
  answer: false
  explanation: "The theorem is relative to a system: for each consistent, effectively axiomatized theory containing enough arithmetic, there is a sentence that theory cannot decide. That sentence can be proved in a stronger theory, for example by adding it as an axiom, and the stronger theory then has an undecided sentence of its own. No true arithmetical sentence is unprovable in every consistent system."

- question: "State Benacerraf's dilemma about mathematical truth and explain why it puts pressure on Platonism."
  type: short-answer
  answer: "A good account of mathematical truth should treat mathematical sentences like other sentences, which suggests they are true because of the objects they refer to, abstract objects for the Platonist. A good account of knowledge seems to require some connection between knowers and what they know, but abstract objects are outside space and time and causally inert. Platonism secures the semantics but leaves our knowledge unexplained."
  explanation: "Benacerraf framed the epistemic side with a causal theory of knowledge that many now reject, but Hartry Field restated the problem as a demand to explain why mathematicians' beliefs reliably match the mathematical facts. Platonists have answered with Gödel's appeal to mathematical intuition, with accounts of knowledge of structures, and with the indispensability argument, which ties mathematical knowledge to the success of science."
```

## Explainer

Your prerequisite on abstract entities introduced Platonism, the view that numbers and sets exist outside space and time, independent of minds. Advanced philosophy of mathematics tests that view against two problems, one about knowledge and one about identity, and develops rivals to it.

The knowledge problem comes from Paul Benacerraf's "Mathematical Truth". Mathematical sentences look like other sentences, so the simplest semantics says they are true because of the objects they describe. But if those objects are abstract and causally inert, it is unclear how anyone could know about them. Gödel's appeal to mathematical intuition is the best-known Platonist answer: he held that we have something like a perception of the objects of set theory, shown in the way some axioms force themselves on us as true. Critics find this faculty mysterious.

The identity problem comes from Benacerraf's "What Numbers Could Not Be". Zermelo's definition makes each number after 0 the set whose only member is its predecessor, so 3 = {2}. Von Neumann's makes each number the set of all smaller numbers, so 3 = {0, 1, 2}. Both support all of arithmetic, yet they disagree on whether 1 is a member of 3. Benacerraf concluded that numbers are not sets. Structuralists take the next step: a number is a position in a structure, and mathematics studies structures. Stewart Shapiro treats structures as abstract objects, while Geoffrey Hellman's modal structuralism speaks of what would hold in any possible system of the right kind.

Nominalists deny that mathematical objects exist. Their main challenge is the Quine-Putnam indispensability argument: our best science quantifies over numbers and functions, so we should believe in them. Hartry Field replied by reformulating Newtonian gravitation without numbers and arguing that mathematics is conservative, adding no new conclusions about physical things. On this fictionalist view, mathematics is useful without being true. Constructivists take another route. Brouwer's intuitionism treats mathematics as mental construction and rejects the law of excluded middle for infinite domains, so an existence proof must show how to construct the object.

Results in logic sharpen these debates. Gödel's first incompleteness theorem shows that every consistent, effectively axiomatized theory containing enough arithmetic leaves some sentence undecided; the second shows that such a theory, under mild further conditions, cannot prove its own consistency. The continuum hypothesis is independent of ZFC, the standard axioms of set theory: Gödel showed it cannot be disproved from them and Cohen that it cannot be proved, assuming ZFC is consistent. Realists hold that it still has a truth value, while pluralists about set theory doubt this. Eugene Wigner's puzzle about the unreasonable effectiveness of mathematics in physics remains open for every position.
