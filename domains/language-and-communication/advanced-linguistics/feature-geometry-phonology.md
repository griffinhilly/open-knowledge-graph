---
id: feature-geometry-phonology
title: Feature Geometry in Phonology
domain: language-and-communication
course: advanced-linguistics
prerequisites:
- id: autosegmental-phonology
  type: hard
- id: phonological-features
  type: hard
- id: feature-matrices-phonology
  type: hard
tags:
- phonology
- features
- feature-geometry
stage: advanced
status: validated
---

# Feature Geometry in Phonology

## Core Idea
Feature geometry claims that distinctive features are organized in one universal tree, where class nodes such as Root, Laryngeal and Place group the features below them. Because phonological rules act on single nodes, the features under a node spread or delete together, and the tree predicts which natural classes can pattern as units. Classic statements of the theory include Clements (1985), Sagey (1986), McCarthy (1988) and Clements and Hume (1995). Later work, notably Mielke (2008), argues instead that features and their groupings emerge from each language's own sound patterns.

## How It's Best Learned
Draw a standard tree with Root, Laryngeal, Place and the articulator nodes Labial, Coronal and Dorsal. Then represent nasal place assimilation as one association line spreading Place. Next, try to write a single rule that spreads [voice] and [Labial] together and see that no node allows it. Finally, read the emergent-features critique against the tree's predictions.

## Common Misconceptions
- Feature geometry lets each language build its own tree. (The classic claim is a single universal hierarchy. The language-specific view comes from later critics such as Mielke, who argue that features emerge from each language's patterns.)
- Any set of features can spread together if a language's rule says so. (The theory predicts that only features grouped under one node act as a unit. A grouping such as [voice] plus [Labial] is predicted not to spread alone.)
- Proposals agree on every detail of the tree. (They differ, for example on where [nasal] and [continuant] attach and on how vowel place relates to consonant place.)

## Questions

```yaml
- question: "In many languages a nasal takes on the place of articulation of a following stop, becoming [m] before [p], [n] before [t] and [ŋ] before [k]. In classic feature geometry, which single operation captures all three outcomes?"
  type: multiple-choice
  options:
    - "Spreading the Laryngeal node from the stop to the nasal"
    - "Spreading the Place node from the stop to the nasal"
    - "Spreading the Root node from the stop to the nasal"
    - "Three separate rules, one each for Labial, Coronal and Dorsal"
  answer: 1
  explanation: "Labial, Coronal and Dorsal are grouped under the Place node, so one rule that spreads Place copies whichever articulator the stop has. Spreading Laryngeal would copy voicing, not place. Spreading Root would copy every feature and make the nasal identical to the stop. Three rules would miss the generalization the tree is built to express."

- question: "What did Clements and Hume (1995) propose about the place features of consonants and vowels?"
  type: multiple-choice
  options:
    - "Consonants and vowels use entirely separate sets of place features with no shared articulators"
    - "Consonants and vowels share the articulator features Labial, Coronal and Dorsal, with vowel place on its own node inside the consonant place structure"
    - "The Place node should be removed and place features attached directly to the Root"
    - "Place features are learned separately in each language and are not part of a universal tree"
  answer: 1
  explanation: "Their unified model uses the same articulator features for both kinds of sound. Rounded vowels are Labial, front vowels are Coronal and back vowels are Dorsal. Vowel place sits on its own node within the consonant place structure, which lets vowel features spread across consonants in some processes. The last option describes the later emergent-features view, not this model."

- question: "Mielke (2008) argues that distinctive features and their groupings are innate and identical in every language."
  type: true-false
  answer: false
  explanation: "Mielke argues the reverse. In his view, features emerge as learners generalize over the sound patterns of their own language. He points to classes that act together in phonology yet are hard to define with a standard universal feature set. This is the main later critique of classic feature geometry, and the debate between the two views continues."

- question: "Using classic feature geometry, explain why a rule that spreads [voice] and [Labial] together, and nothing else, is predicted not to occur."
  type: short-answer
  answer: "Rules act on single nodes, and no node in the tree groups [voice] with [Labial] alone. [voice] sits under the Laryngeal node and [Labial] sits under the Place node. The lowest node that dominates both is the Root, and spreading the Root copies every feature of the segment. So the theory predicts total assimilation or two separate processes, not a rule that spreads exactly these two features."
  explanation: "This is how the tree makes a testable claim. Features under a shared node form a natural class that can spread as a unit, and features in different branches can act together only through a higher node that also carries other features. A firm case of [voice] and [Labial] spreading alone would count against the classic model."
```

## Explainer

Autosegmental phonology puts features on separate tiers, linked to segments by association lines, so a feature can spread or delete on its own. Feature matrices treat a segment as an unordered list of features. Feature geometry asks how the tiers relate to one another. Its answer, in work by Clements (1985), Sagey (1986) and McCarthy (1988), is a single universal tree.

At the top of the tree is the **Root node**, which stands for the whole segment. McCarthy argued that the major-class features, [sonorant] and [consonantal], belong to the Root itself. Below it, the **Laryngeal node** groups [voice], [spread glottis] and [constricted glottis]. Clements's 1985 model also had a **supralaryngeal node** dominating Place and Manner. The **Place node** dominates the articulator nodes **Labial**, **Coronal** and **Dorsal**. Sagey's dissertation developed this articulator-based view of place, with finer features such as [round] under Labial and [anterior] under Coronal.

The tree is a hypothesis about natural classes. A rule spreads or deletes one node, and everything under that node goes with it. Take a nasal before a stop: it becomes [m] before [p], [n] before [t] and [ŋ] before [k]. One rule that spreads the Place node from the stop to the nasal covers all three cases. The tree also forbids things. No node groups [voice] with [Labial] alone, so no single rule should spread just those two. Every claimed grouping is open to counterexamples.

Proposals differ in detail. Some attach [nasal] to a soft-palate node and others to the Root, and the position of [continuant] also varies. Clements and Hume (1995) replaced the supralaryngeal node with an **oral cavity** node. They also gave consonants and vowels the same articulator features. In their model, rounded vowels are Labial, front vowels are Coronal and back vowels are Dorsal, and vowel place sits on its own node inside consonant place. This explains why a vowel can share place with a neighboring consonant.

The main later critique questions whether the tree is innate at all. In *The Emergence of Distinctive Features* (2008), Jeff Mielke surveyed the sound classes that act together across many languages. He found that many of these classes are hard to express with a standard universal feature set. He proposed that learners build features and groupings from the patterns of the language they hear. Defenders of a universal tree can point to strong tendencies across languages, such as the frequency of place assimilation. The question remains open: some researchers treat the tree as part of universal grammar, and others treat it as a summary of common patterns.
