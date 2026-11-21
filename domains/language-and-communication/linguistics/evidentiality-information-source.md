---
id: evidentiality-information-source
title: Evidentiality (Information Source Marking)
domain: language-and-communication
course: linguistics
prerequisites:
- id: linguistic-pragmatics
  type: hard
- id: morphological-structure
  type: hard
builds-toward:
- modal-semantics-necessity-possibility
tags:
- pragmatics
- morphology
- semantic-marking
- information-structure
stage: formal-systems
status: validated
---

# Evidentiality (Information Source Marking)

## Core Idea
Evidentiality is a morphosyntactic system that obligatorily or frequently marks the speaker's source of information: direct perception, inference, reported speech, or other epistemic access. Languages with rich evidential systems (e.g., Quechua, Turkish, Korean) require speakers to grammatically encode how they know what they are asserting.

## How It's Best Learned
Study a language with obligatory evidential marking to observe morpheme placement and interaction with tense and aspect. Then examine languages where evidentiality is optional or expressed through lexical adverbials (reportedly, obviously) to understand the spectrum of grammaticalization.

## Common Misconceptions
- Evidential markers show how certain the speaker is. (They mark the source of the information; certainty is the domain of epistemic modality, though inferential and reportative markers can carry an implication of lower certainty.)
- A reportative marker means the speaker doubts the report. (It marks that the information came from someone else; in many languages speakers use it whether or not they believe what they pass on.)
- English has an evidential system because it has words like "apparently" and "reportedly." (These express evidential meaning lexically and optionally; linguists usually reserve "evidential system" for grammaticalized marking, which English lacks.)
- Every evidential system has the same three categories. (Systems vary in size, from a two-way witnessed versus non-witnessed split, as in the Turkish past, to systems that also separate visual from non-visual sensory evidence.)

## Questions

```yaml
- question: "A Turkish speaker uses the indirect past tense (-miş) to describe an event they personally witnessed. According to the Turkish evidential system, what does this signal to listeners?"
  type: multiple-choice
  options:
    - "That the event happened a long time ago, since -miş marks remote past tense"
    - "That the speaker is being polite and modest about their own direct experience"
    - "That the speaker did not directly witness the event — asserting direct knowledge of something you only inferred is a form of dishonesty in Turkish"
    - "That the speaker is uncertain whether the event actually occurred"
  answer: 2
  explanation: "Turkish has two grammatically distinct past tenses: -di (direct, witnessed) and -miş (indirect, unwitnessed/inferential/reportative). These are not stylistic variants — they obligatorily encode the speaker's relationship to the information. Using -miş for something you personally saw would misrepresent your source, not merely be imprecise (unless it signals surprise at a newly discovered fact, a separate mirative use of -miş). The evidential system makes a claim about epistemic source, and misrepresenting that source carries social weight. This illustrates why evidentiality is a grammatical category with real communicative consequences, not just a rhetorical flourish."

- question: "What is the key distinction between evidentiality and epistemic modality?"
  type: multiple-choice
  options:
    - "Evidentiality is found only in non-European languages; epistemic modality is a feature of European languages"
    - "Evidentiality encodes the source of the speaker's information (how they know); epistemic modality encodes the speaker's degree of certainty (how confident they are)"
    - "Evidentiality is a lexical phenomenon expressed through adverbs; epistemic modality is always grammatically encoded through morphology"
    - "Evidentiality and epistemic modality are two names for the same grammatical category, differing only in terminology"
  answer: 1
  explanation: "Evidentiality answers 'how do you know this?' (direct perception, inference, hearsay), while epistemic modality answers 'how certain are you?' (possible, probable, certain). The two can interact — inferential evidentials often carry implications of lower certainty — but they are grammatically distinct in languages that encode both. English blurs this distinction by using modal verbs ('must', 'might') to do some evidential work ('She must have left' = inference from evidence), but the grammaticalization is incomplete. Languages like Quechua grammatically separate the two systems."

- question: "In English, evidentiality is grammatically obligatory — speakers are expected to generally indicate their source of information using modal verbs like 'should' or 'might.'"
  type: true-false
  answer: false
  explanation: "English evidentiality is optional and lexical, not obligatory and morphological. English speakers can signal their epistemic source through adverbs ('reportedly,' 'obviously,' 'apparently') and modal expressions ('I heard that,' 'I saw with my own eyes'), but they can also leave the source entirely unspecified. By contrast, languages with grammatical evidential marking (Quechua, Turkish, Korean) build source categories into their morphology; in the Turkish past tense, for example, a source choice cannot be omitted without violating grammatical rules. English modal verbs ('must have') express some evidential meaning but are not the same as dedicated evidential morphemes."

- question: "In languages with obligatory evidential marking, the evidential category is a grammatical feature comparable to tense or aspect — it is morphologically expressed and cannot be omitted in a well-formed utterance."
  type: true-false
  answer: true
  explanation: "This is the defining characteristic of obligatory evidential systems. In Turkish, you cannot form a past-tense assertion without choosing between the witnessed (-di) and unwitnessed (-miş) past — they are grammatically distinct categories, not optional adornments. The same holds in Quechua, which has a rich evidential paradigm integrated into the verbal morphology. This parallels how English speakers cannot form a past-tense verb without morphologically marking it (walked, not walk) — the category is obligatory. The grammaticalization of evidentiality into morphology rather than optional lexical hedges distinguishes these languages from English."

- question: "Why is evidentiality considered a grammatical category rather than simply a pragmatic phenomenon? What is the key difference between expressing evidential meaning grammatically versus lexically?"
  type: short-answer
  answer: "Evidentiality is grammatical when it is obligatorily encoded through morphology or syntax — speakers cannot omit it without producing an ungrammatical sentence. In Turkish, choosing between -di and -miş is not optional; every past-tense assertion requires one. This is parallel to tense or number agreement. By contrast, pragmatic or lexical evidentiality (English 'reportedly,' 'I heard that') is optional — speakers choose to include it for communicative effect but can leave it out without grammatical violation. The grammaticalization criterion (obligatory morphological marking) is what distinguishes evidential systems from mere hedging conventions."
  explanation: "The grammatical/lexical distinction matters because it reveals that languages differ in which aspects of meaning they conventionally grammaticalize. English grammaticalizes tense (obligatory past/present/future distinction) but not evidentiality. Quechua grammaticalizes both. This shows that evidentiality is universally relevant to human communication — every speaker has sources of information — but languages vary in whether they treat source-marking as grammatically obligatory or pragmatically optional. Studying languages with obligatory evidentials reveals categories that exist but are simply not surfaced as grammar in English."
```

## Explainer

You already know from pragmatics that language does more than convey propositional content — it encodes the speaker's relationship to that content. You also know from morphology that grammatical categories can be obligatorily marked through bound morphemes or free grammatical words. **Evidentiality** sits at the intersection of these two domains: it is a grammatical category that encodes not *what* is being claimed but *how the speaker knows it*.

In everyday English, you can optionally signal your epistemic source through adverbs and hedges: "reportedly," "obviously," "I heard that," "apparently," "I saw with my own eyes." But these are lexical choices — you can leave them out. In languages with **obligatory evidential marking**, leaving the source unspecified is not an option. Quechua, Turkish, and Korean, for instance, make source marking a regular part of their grammar; Turkish requires a choice of source in every past-tense statement. The major distinctions typically encoded are: **direct evidence** (the speaker personally witnessed the event), **inferential** (the speaker is reasoning from visible results — you see smoke and conclude there was a fire), and **reportative** (the speaker heard about it from someone else). Some systems add finer distinctions: hearsay from a named source versus general rumor, inference from physical evidence versus inference from general knowledge.

Consider a Turkish example. If you say "geldi" (came-PAST), you're asserting direct knowledge — you saw the person arrive. If you say "gelmiş" (came-INDIRECT.PAST), you're signaling you weren't a direct witness: you inferred it or heard it from someone else. The morpheme *-miş* is more than a past tense — Turkish has two separate past tenses, one for witnessed and one for unwitnessed events. This is not a subtle stylistic choice; it is grammatically obligatory. Misusing the evidential marker in Turkish carries social weight — asserting direct knowledge of something you only inferred is a form of dishonesty, not just an imprecision.

What makes evidentiality theoretically fascinating is its relationship to epistemic modality, which you'll encounter in the builds-toward topic. Modality encodes degrees of certainty (*might*, *must*, *probably*); evidentiality encodes source of evidence. The two often interact — inferential evidentials frequently carry an implication of lower certainty — but they are grammatically distinct in languages that encode both. English blurs this distinction by using modal verbs to do some evidential work ("She *must have* left already" = inference from evidence), but the grammaticalization is incomplete. Studying languages with richer evidential systems reveals that these categories are grammatically real, universally relevant to human communication, and simply expressed differently across languages — not absent in some and present in others, but variously grammaticalized along a continuum from obligatory morphological marking to optional lexical signaling.
