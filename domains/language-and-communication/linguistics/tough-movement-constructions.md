---
id: tough-movement-constructions
title: Tough-Movement Constructions
domain: language-and-communication
course: linguistics
prerequisites:
- id: control-and-raising-constructions
  type: hard
- id: movement-and-transformations
  type: hard
- id: long-distance-extraction
  type: soft
- id: cleft-constructions
  type: soft
tags:
- syntax
- movement
- constructions
- argument-structure
stage: expert
status: validated
---
# Tough-Movement Constructions

## Core Idea
Tough-constructions (e.g., 'This problem is tough to solve') involve apparent extraction of an underlying object to the subject position of an evaluative adjective. Analysis remains debated: raising, movement, or control. The construction is restricted to English and similar languages and interacts with complex predicate structure.

## How It's Best Learned
Start from the pair "John is easy to please" and "John is eager to please", and paraphrase each as "It is ___ to please John"; only the "easy" version works. Then build a table of tough (easy, hard), raising (seem, likely), and control (eager, try) predicates, and test each for a fillable gap, an it-paraphrase, and whether the subject gets a role from the matrix predicate.

## Common Misconceptions
- In "John is easy to please", John does the pleasing. (John is the one pleased, as the paraphrase "It is easy for anyone to please John" shows; in "John is eager to please", John does the pleasing.)
- Any adjective can appear in the tough pattern. (Only a limited class allows it, including easy, hard, tough, difficult, and impossible; "This book is likely to read" is ungrammatical.)
- The gap must be the direct object of the infinitive. (It can also be the object of a preposition, as in "This violin is easy to play sonatas on", though it cannot be the infinitive's subject.)

## Questions

```yaml
- question: "In 'This sonata is easy to play,' the object position of 'play' is empty — you cannot say 'This sonata is easy to play it.' This gap provides the strongest evidence for which analysis of tough-movement?"
  type: multiple-choice
  options:
    - "The control analysis, because the subject controls a silent PRO in the embedded clause's object position"
    - "The movement analysis, because movement leaves a trace in the extraction site and a pronoun cannot simultaneously occupy that position"
    - "The raising analysis, because raising predicates always produce gaps in embedded clauses"
    - "A construction grammar analysis, because the gap reflects the NP's membership in both matrix and embedded clauses"
  answer: 1
  explanation: "The impossibility of 'This sonata is easy to play it' — where a pronoun co-refers with the fronted subject — is a classic diagnostic for movement. Movement leaves a trace or gap in the original position; inserting a pronoun there creates two elements competing for the same thematic role. Standard control predicates allow pronouns in embedded positions ('John is eager to see him,' with different referents). The gap in tough-constructions behaves like a movement trace, supporting the movement analysis over control."

- question: "The raising analysis of tough-movement faces a specific empirical challenge. What is it?"
  type: multiple-choice
  options:
    - "Raising predicates require the matrix subject to bear a thematic role, but tough-adjectives assign no thematic role to their subjects"
    - "Raising predicates permit expletive subjects (as in 'It seems that she left'), but tough-adjectives resist expletive subjects in the raising configuration"
    - "The embedded infinitival in tough-constructions lacks a gap, unlike canonical raising derivations"
    - "Raising only applies to clausal complements, not to infinitival complements of adjectives"
  answer: 1
  explanation: "Canonical raising predicates like 'seem' allow expletive subjects: 'It seems that she left' raises to 'She seems to have left.' If tough-movement were raising, we should be able to raise 'this problem' out of 'It is tough to solve this problem' to get 'This problem is tough to solve.' But the expletive starting point resists this — tough-adjectives require a specific, referential NP in subject position. This looks more like control (where the controller must be referential) than like raising, blocking a clean raising account."

- question: "In 'This problem is tough to solve,' the subject 'this problem' receives a thematic role from the adjective 'tough' in the matrix clause."
  type: true-false
  answer: false
  explanation: "This is the key diagnostic distinguishing tough-movement from control. In a standard control predicate like 'John is eager to leave,' 'John' receives a thematic role from 'eager' — John is the experiencer of eagerness. In tough-constructions, 'this problem' is not experiencing toughness; the toughness belongs to the solving event. The subject's semantic interpretation comes entirely from the embedded clause (it is the thing being solved). This semantic inertness of the matrix subject is the pattern of raising, not control — the subject has no matrix thematic role."

- question: "Standard object control predicates like 'persuade' differ from tough-adjectives in that the controller in a control predicate receives a thematic role from the matrix predicate."
  type: true-false
  answer: true
  explanation: "In 'I persuaded John to leave,' the subject 'I' receives the agent role from 'persuade' in the matrix clause. The controller (John) has a thematic role as the theme of persuading. Both participants have clear thematic relationships to matrix predicates. Tough-adjectives assign no thematic role to the matrix subject at all — 'this problem' has no role in the difficulty event; its semantic interpretation comes entirely from the embedded clause. This lack of a matrix thematic role is precisely what tough-movement shares with raising, and what it does not share with control."

- question: "What three syntactic categories does tough-movement simultaneously resemble, and what specific property of the construction is evidence for each resemblance?"
  type: short-answer
  answer: "Tough-movement resembles (1) movement: the gap inside the embedded infinitival — the object position of 'solve' is empty and cannot be filled with a co-referential pronoun, exactly as movement leaves a trace. (2) Raising: the subject has no matrix thematic role — 'this problem' is semantically inert in the matrix and gets its interpretation from the embedded clause, as raised subjects get their thematic role from the embedded predicate. (3) Control: the requirement for a referential (non-expletive) NP in subject position — control predicates require referential controllers, and tough-adjectives resist expletive subjects in the raising-like configuration."
  explanation: "This overlap is why tough-movement is theoretically productive: it sits at the boundary between three well-studied construction types and forces refinement of the criteria used to distinguish them. Current minimalist analyses treat it as A-movement with special properties, but the construction continues to motivate debate about the empirical frontier between raising and control — categories that look clearly distinct in canonical cases but blur at the margins."
```

## Explainer

You have already studied **raising** (where a noun phrase moves from an embedded clause to the matrix subject position without acquiring a thematic role there) and **control** (where the matrix subject provides the interpretation of a silent PRO subject in the embedded clause). Tough-movement sits at the intersection of these, and what makes it so theoretically interesting is that neither analysis is fully satisfactory.

Start with the surface form: "This problem is tough to solve." The noun phrase *this problem* is the matrix subject of *is tough*. But semantically, *this problem* is not the one experiencing toughness — it is the entity being solved. The toughness belongs to the *solving*. Contrast this with "It is tough to solve this problem," where *this problem* sits in its thematically natural position as the object of *solve*. Tough-movement takes that object and fronts it to the matrix subject position, leaving a **gap** inside the infinitival clause: "This problem is tough [to solve \_\_\_]."

The **movement analysis** treats this exactly as it looks: *this problem* has been moved (extracted) from inside the embedded infinitival and left-dislocated to the matrix subject position, leaving a trace or gap behind. Evidence for movement includes the fact that the object position is empty — you cannot say "This problem is tough to solve it" (the pronoun and the fronted NP compete for the same thematic role). Movement analyses handle the gap naturally.

The **control analysis** argues instead that the matrix subject is a controller, and the embedded subject is PRO (silent, controlled by the matrix NP). But this runs into trouble: *tough*-adjectives are not normal control predicates. In standard object control ("I persuaded John [PRO to leave]"), the controller bears a thematic role in the matrix clause. In "*This problem* is tough," *this problem* has no matrix thematic role — it is not experiencing toughness, being evaluated, or doing anything in the matrix. This looks more like **raising**, where the subject is semantically inert in the matrix and derives its interpretation from the embedded clause.

The **raising analysis** faces its own challenge: raising predicates (like *seem*) allow expletive subjects ("It seems that she left" → "She seems to have left"). But tough-adjectives resist expletives: "*It is tough to solve" is grammatical only as an impersonal, not as the source of a raising derivation where *it* is semantically the object of *solve*. The construction appears to require a specific, referential NP in subject position — which is more characteristic of control.

This is why the debate persists: tough-movement looks like movement in its gap-leaving behavior, like raising in its lack of a matrix thematic role, and like control in its requirement for a referential subject. Current minimalist analyses generally treat it as a form of A-movement with special properties, but the construction remains a productive test case for the boundary between raising and control — two categories you can now see have a fuzzy empirical frontier.
