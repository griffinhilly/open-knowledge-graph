---
id: philosophy-of-biology
title: "Philosophy of Biology"
domain: philosophy
course: philosophy-of-science
prerequisites:
- id: natural-selection
  type: hard
- id: emergence-and-levels
  type: soft
- id: natural-kinds-classification
  type: soft
- id: reduction-emergence-science
  type: soft
builds-toward: []
tags:
- biology
- evolution
- organisms
- life
stage: advanced
status: validated
---

# Philosophy of Biology

## Core Idea
Philosophy of biology explores questions central to understanding life: what is life? Is teleology (goal-directed behavior) real or merely apparent? How should we understand species, adaptation, and natural selection? The field grapples with issues of reduction (can biology be reduced to chemistry and physics?), emergence (do biological systems exhibit properties that cannot be derived from their parts?), and the uniqueness of biological explanation. It also examines design arguments, the relationship between function and evolution, and whether biology requires special metaphysical categories.

## How It's Best Learned
Start from one trait, such as the vertebrate heart, and ask three questions: what its function is, why it evolved, and whether it is an adaptation or a byproduct. Then read Gould and Lewontin's "The Spandrels of San Marco" and list the non-adaptive explanations it offers. Finally, test the biological species concept on bacteria.

## Common Misconceptions
- Talk of a trait's function means evolution was aiming at a goal. (On the selected-effects account, a trait's function is the effect for which past selection favored it. This grounds function talk in history and needs no foresight or designer.)
- Every trait is an adaptation shaped by selection for its current use. (Traits can be byproducts of other traits, results of genetic drift, or products of developmental constraint, and some now serve uses they did not evolve for. Gould and Lewontin criticized telling adaptive stories without testing these alternatives.)
- "Survival of the fittest" is circular, so natural selection explains nothing. (If fitness meant actual survival, the slogan would be empty. On the propensity interpretation, fitness is expected reproductive success given an organism's traits and environment, so citing fitness to explain who survives is not circular.)
- Each species is defined by a fixed set of traits that all and only its members share. (Species vary internally and change over time. Many philosophers treat species as lineages or historical individuals, and biologists use several species concepts suited to different organisms.)

## Questions

```yaml
- question: "The heart pumps blood and also makes a thumping sound. On the selected-effects account of function, why is pumping blood its function while thumping is not?"
  type: multiple-choice
  options:
    - "Pumping happens continuously, while the thumping is noticed only occasionally"
    - "Pumping benefits the organism now, whatever the heart's evolutionary history"
    - "Ancestral hearts were favored by selection because they pumped blood, not because they thumped"
    - "Pumping can be measured physically, while the sound depends on a listener"
  answer: 2
  explanation: "The selected-effects (etiological) account says a trait's function is the effect that explains why the trait was selected and kept. Hearts spread because they circulated blood; the sound is a side effect that played no part in that selection. Current benefit is the basis of other accounts of function, and frequency or measurability does not settle what a trait is for."

- question: "What was the main target of Gould and Lewontin's critique in 'The Spandrels of San Marco'?"
  type: multiple-choice
  options:
    - "Assuming each trait is an adaptation and accepting a plausible selective story without testing alternatives"
    - "The theory of natural selection as an explanation of any trait at all"
    - "The claim that genes, not organisms, are the units on which selection acts"
    - "The use of mathematical models in population genetics"
  answer: 0
  explanation: "Gould and Lewontin accepted natural selection. They objected to an adaptationist program that breaks organisms into traits, explains each as an adaptation, and replaces a failed adaptive story with another one. Their spandrels analogy points to architectural byproducts that were later decorated, as traits can arise as byproducts, through drift or under developmental constraint. The gene's-eye view and population-genetic models were not the target of this paper."

- question: "The biological species concept, which groups organisms by interbreeding and reproductive isolation, gives no clear way to group organisms that reproduce only asexually."
  type: true-false
  answer: true
  explanation: "Organisms that reproduce only asexually do not interbreed, so a concept defined by interbreeding cannot sort them into species. This is one reason biologists also use phylogenetic, ecological and morphological species concepts, and one reason philosophers speak of a species problem."

- question: "Explain the gene's-eye view of natural selection and one reason some philosophers and biologists argue that selection can also act at other levels."
  type: short-answer
  answer: "On the gene's-eye view, genes are the units that persist across generations, and organisms are vehicles that genes build; selection favors genes that leave more copies of themselves. Critics reply that selection acts on the traits of whole organisms, and that when a population is divided into groups, groups with more cooperators can outproduce other groups, so selection can act among groups as well as within them."
  explanation: "Richard Dawkins and George Williams developed the gene's-eye view. David Hull's notion of the interactor, and Elliott Sober and David Sloan Wilson's multilevel selection, frame the reply. Part of the debate is whether choosing a level is a question of causal fact or of bookkeeping, since the same evolutionary change can often be described at more than one level."
```

## Explainer

Your prerequisite on natural selection gave you a mechanism: heritable variation in traits that affect survival and reproduction leads to change across generations. Philosophy of biology asks what that mechanism lets us say about living things and whether biology needs its own concepts.

Start with teleology. Biologists say the heart is for pumping blood and the eye is for seeing. Before Darwin, such talk suggested a designer. The selected-effects account, which grew out of Larry Wright's etiological analysis and was developed by Ruth Millikan and Karen Neander, gives it a naturalistic reading: a trait's function is the effect that explains why past selection favored it. Robert Cummins's rival causal-role account ties function to the contribution a part makes to a capacity of the whole system, whatever its history. The two come apart for a useful new mutation, which has a causal role but no selection history.

Next is adaptation. Stephen Jay Gould and Richard Lewontin criticized an adaptationist program that treats each trait as an adaptation and replaces a failed adaptive story with another. Traits can be byproducts of other traits, products of drift, or results of developmental constraint. Defenders reply that assuming adaptation is a fruitful working hypothesis that can be tested. Both sides accept that selection occurs; they disagree about how readily to assume it explains a given trait.

Species raise a classification problem tied to your prerequisite on natural kinds. Traditional kinds are defined by essences, but species vary within themselves and evolve. Michael Ghiselin and David Hull argued that species are better seen as individuals, lineages bounded in space and time with a beginning and possibly an end, than as kinds. Of the several species concepts biologists use, Ernst Mayr's biological species concept, based on interbreeding, does not fit asexual organisms, while phylogenetic concepts group organisms by patterns of descent.

What does selection act on? Richard Dawkins and George Williams defended a gene's-eye view, on which genes are the units that persist across generations; Dawkins called organisms their vehicles. Elliott Sober and David Sloan Wilson defend multilevel selection, on which selection can act on groups as well as on genes and organisms. Fitness itself needs care: on the propensity interpretation it is expected reproductive success, which keeps survival of the fittest from being an empty slogan.

Genetics is a test case for your prerequisite on reduction and emergence. Molecular biology explains much about genes, but David Hull, Philip Kitcher and others have argued that classical genetics does not reduce cleanly to it, partly because the classical gene does not correspond one-to-one with any single kind of molecular structure. Whether biology is autonomous in this sense remains debated.
