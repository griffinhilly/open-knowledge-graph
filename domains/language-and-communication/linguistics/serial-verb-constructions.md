---
id: serial-verb-constructions
title: Serial Verb Constructions (SVCs)
domain: language-and-communication
course: linguistics
prerequisites:
- id: syntactic-structure
  type: hard
- id: constituency-and-phrases
  type: hard
- id: linguistic-typology
  type: hard
tags:
- syntax
- typology
- verbs
- clause-structure
stage: formal-systems
status: validated
---

# Serial Verb Constructions (SVCs)

## Core Idea
Serial verb constructions are sequences of two or more verbs functioning as a single complex predicate with unified tense/aspect and shared arguments. Common in West African and East Asian languages, SVCs encode meanings that European languages express through adverbial, coordinate, or complex clausal structures.

## How It's Best Learned
Take one glossed SVC, such as Ewe "she take knife cut meat", and translate it into English three ways: as coordination, as a purpose clause, and with a prepositional phrase ("with a knife"). Note what each version adds or loses. Then run the diagnostics on the glossed data: check whether one tense or negation marker covers both verbs, and list which arguments the verbs share.

## Common Misconceptions
- A serial verb construction is two clauses with "and" left out. (It has properties coordination lacks, such as one tense or aspect marking for the whole series and shared arguments with no connective.)
- Each verb in a series keeps its full independent meaning. (Verbs in some positions often drift toward grammatical meanings: a verb meaning "give" can come to mark a recipient or beneficiary, and "take" can introduce an instrument.)
- SVCs are a feature of a few West African languages. (They occur in many unrelated families, including Kwa languages, Mandarin, and Vietnamese, and in many creoles.)
- Any sequence of two verbs counts as an SVC. (English "want to leave" links its verbs with "to", and "try and win" uses a connective; SVCs have no such marker between the verbs.)

## Questions

```yaml
- question: "The Ewe sentence translating literally as 'She take knife cut meat' contains two verbs with no conjunction between them, shares a single tense marking, and the knife is understood as both what she took and what she used to cut. What syntactic property most clearly identifies this as a serial verb construction rather than a coordinate clause?"
  type: multiple-choice
  options:
    - "The absence of a subject pronoun before the second verb"
    - "The fact that both verbs are in the same tense"
    - "Argument sharing — 'knife' serves as the object of 'take' and simultaneously as an instrument for 'cut,' with no overt connective linking the predicates"
    - "The construction describes a single unitary event rather than a sequence"
  answer: 2
  explanation: "Argument sharing is the key diagnostic for SVCs. In true SVCs, an argument of the first verb functions simultaneously as an argument of the second verb — here, 'knife' is both the object taken and the instrument used. This co-indexing of arguments across verbs, with no conjunction or subordinator, is structurally different from coordination (where each clause has its own argument structure) and from purposive complements (which have their own subject). Shared tense (option B) is a feature of SVCs but not uniquely diagnostic; many coordination constructions share tense. The absence of subject repetition (option A) is common but not the defining property."

- question: "Why do many European-language speakers initially misanalyze serial verb constructions as grammatical errors or as coordinate clauses with missing conjunctions?"
  type: multiple-choice
  options:
    - "Because SVCs only occur in unwritten languages, making them unfamiliar to literate speakers"
    - "Because the one-verb-per-clause tendency is so deeply entrenched in European languages that multi-verb sequences feel like violations rather than legitimate structures"
    - "Because European linguists have not studied African and Asian languages carefully enough to recognize the pattern"
    - "Because SVCs are derived from historical processes of grammaticalization that don't occur in European languages"
  answer: 1
  explanation: "European languages — especially English, French, German — enforce a strong one-main-verb-per-finite-clause pattern. When European-language speakers encounter a sentence with two verbs and no conjunction, their grammatical intuitions flag it as incomplete or erroneous, because in their native language such a sequence would be ungrammatical. This is a typological bias, not a universal of grammar. SVCs reveal that the one-verb-per-clause property is a feature of one set of languages, not a necessary property of human language. Recognizing this requires the typological perspective that looks for cross-linguistic patterns rather than measuring all languages against a European template."

- question: "Serial verb constructions are found extensively in West African languages (Ewe, Yoruba, Akan) and many East Asian languages (Mandarin, Vietnamese, Cantonese), demonstrating that the one-verb-per-clause pattern in European languages is a typological tendency, not a universal of grammar."
  type: true-false
  answer: true
  explanation: "SVCs are robustly attested across unrelated language families — Kwa (West Africa), Niger-Congo more broadly, and Sino-Tibetan, Tai-Kadai, and Austroasiatic families in East and Southeast Asia. Their wide distribution in genealogically unrelated languages suggests they are a genuine typological category, not an accident of borrowing or common ancestry. The fact that they appear so consistently in languages that have no historical connection to each other confirms that the one-verb-per-clause pattern is not a universal constraint on human language but a feature that some language families have grammaticalized and others have not."

- question: "Serial verb constructions are best understood as coordinate clauses in which the conjunction ('and' or 'then') has been deleted or omitted in casual speech."
  type: true-false
  answer: false
  explanation: "SVCs are not reduced coordination — they have distinct structural properties that set them apart. In coordination, each clause maintains its own argument structure; arguments are not shared between clauses except through overt pronouns or ellipsis. In SVCs, the shared argument is a defining property, not a reduced element. Additionally, SVCs have unified tense/aspect marking: a single tense marker scopes over the whole construction, whereas coordinated clauses can each take independent tense markings. The argument-sharing and unified tense properties are not derivable from coordination-with-deletion; they require a distinct structural analysis. SVCs are a legitimate grammatical category, not impoverished coordination."

- question: "What is the significance of 'argument sharing' as a diagnostic for serial verb constructions, and why does it distinguish SVCs from both coordination and subordination?"
  type: short-answer
  answer: "Argument sharing means that a single NP functions as an argument of two or more verbs simultaneously — typically, the object of the first verb serves as subject or instrument of the second, with no overt pronoun, conjunction, or subordinator connecting them. This is structurally impossible in coordination: two coordinated clauses each have their own argument structure, and any shared participant is referenced by a repeated noun or pronoun in the second clause. In subordination, the embedded clause has its own predicate and argument structure, typically marked by a complementizer or infinitive. The SVC's shared argument with no connective indicates that the two verbs form a single complex predicate — they jointly describe one event structure with shared participants, not two events linked by logical or temporal connectives. This property forces syntacticians to reconsider what it means for a clause to be a clause."
  explanation: "The diagnostic significance goes beyond taxonomy: argument sharing reveals that in SVC languages, the verb phrase can be genuinely complex — hosting multiple verbal heads that share syntactic positions — in ways that European-language grammars don't permit. This has implications for Universal Grammar: if some languages allow multi-headed VPs and others don't, the variation itself is a datum about the range of possible human grammars."
```

## Explainer

From your study of syntactic structure and constituency, you know that a canonical clause in English has one main verb whose tense anchors the event and whose argument structure specifies the participants. When you want to describe two events with distinct participants or times, you use two clauses — either coordinated (*She ran and she fell*) or subordinated (*She fell while running*). This one-verb-per-clause tendency is so entrenched in European languages that it can feel like a universal of grammar. **Serial verb constructions** (SVCs) reveal that it is not.

In a language with SVCs, two or more verbs appear in sequence within a single clause, sharing a single tense/aspect marking and sharing one or more arguments, without any conjunction or subordinator between them. The Ewe sentence from West Africa translating literally as "She take knife cut meat" contains two verbs — *take* and *cut* — but only one tense marking (on the whole construction), one subject (*she*), and a shared argument (*knife*, the object of *take* and the instrument of *cut*). English forces you to choose between "*She took a knife and cut the meat*" (two coordinate clauses) or "*She used a knife to cut the meat*" (infinitive complement), each of which packages the information differently. The SVC treats the taking and cutting as a single integrated event, not two sequential ones.

From your typology prerequisite, you know that languages vary systematically in how they encode motion and manner. SVCs are a major typological mechanism for encoding **complex events** without grammatical subordination. They appear extensively in Kwa languages (Ewe, Akan), other Niger-Congo languages such as Yoruba, and many Southeast Asian and East Asian languages including Mandarin, Vietnamese, and Cantonese. In Mandarin, the construction *ta pao-chu qu* ("he run-exit go") packs motion, path, and direction into a verbal sequence where English would require an adverbial or prepositional phrase. The three verbs share a single subject and are temporally ordered within the event, but there is no coordinator and no separate tense for each.

The syntactic analysis of SVCs is contested precisely because they challenge the constituency assumptions you studied. Are the verbs each heads of their own VP, projecting separate predicate structures that happen to merge? Or do they form a single complex predicate with one VP? The key diagnostic is **argument sharing**: in a true SVC, the verbs share arguments (*She take knife cut meat* — *she* is the subject of both verbs, and *knife* is both what she took and the instrument of cutting). This shared argument structure with no overt connective is what distinguishes SVCs from simple coordination and from causative or purposive complements, which have their own structural signatures. Resolving the constituency question forces syntacticians to reconsider which features — shared tense, shared arguments, absence of conjunction — are definitional to clause-hood itself.
