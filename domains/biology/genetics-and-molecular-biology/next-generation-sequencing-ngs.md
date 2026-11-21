---
id: next-generation-sequencing-ngs
title: Next Generation Sequencing Technologies and Platforms
domain: biology
course: genetics-and-molecular-biology
prerequisites:
- id: pcr
  type: hard
- id: genomics-overview
  type: hard
builds-toward:
- variant-annotation-interpretation
tags:
- ngs
- next-generation-sequencing
- illumina
- dna-sequencing
- high-throughput-sequencing
stage: formal-systems
status: validated
---

# Next Generation Sequencing Technologies and Platforms

## Core Idea
Next-generation sequencing (NGS) technologies sequence millions of DNA fragments in parallel, vastly outpacing Sanger sequencing in throughput and cost. Illumina sequencing uses reversible terminator chemistry, Ion Torrent uses semiconductor sensing of pH changes, and long-read technologies (PacBio, Oxford Nanopore) sequence 10-100 kb fragments. NGS enables whole-genome/exome sequencing, RNA-seq, ChIP-seq, and targeted variant detection, revolutionizing genomics and diagnostics.

## How It's Best Learned
Follow one fragment through an Illumina run on paper: fragment and add adapters, bind it to the flow cell, bridge-amplify it into a cluster, then run four cycles of labeled reversible terminators, writing down the base imaged at each cycle. Then lay a 150-bp read and a 20-kb read against a genome sketch with a 5-kb repeat and see which read can place the repeat.

## Common Misconceptions
- NGS is faster because it reads each base faster than Sanger sequencing. (Its advantage is parallelism. Millions of clusters are read at once, while Sanger reads one fragment per capillary.)
- Longer reads are better for every job. (Long reads span repeats and structural variants, but short reads remain cheaper per base and are widely used where depth matters, such as counting transcripts in RNA-seq.)
- One pass over the genome is enough to read it. (Each read covers a tiny piece and some contain errors, so the genome is sampled many times over, often around 30 reads per position for a human genome, to call bases reliably.)
- Exome sequencing examines the whole genome. (It targets the protein-coding regions, about 1.5% of the genome, so variants in noncoding regulatory DNA are mostly missed.)

## Questions

```yaml
- question: "A student says: 'NGS is faster than Sanger sequencing because it reads each DNA fragment more quickly.' What is the actual source of NGS's overwhelming throughput advantage?"
  type: multiple-choice
  options:
    - "The student is correct — NGS chemistry processes each base pair faster than Sanger's dideoxy chemistry"
    - "NGS achieves massive parallelism: it sequences millions of DNA fragments simultaneously across a flow cell, while Sanger reads essentially one fragment at a time"
    - "NGS requires no amplification step, eliminating the time needed for PCR before sequencing"
    - "NGS reads much longer fragments, so fewer total reads are needed to cover a genome"
  answer: 1
  explanation: "The per-base chemistry of NGS is not necessarily faster than Sanger; each sequencing cycle still takes time. The transformative advantage is parallelism: a single Illumina run can generate billions of bases because millions of clusters are all being imaged simultaneously in each cycle. Sanger sequencing runs one capillary at a time (or a few dozen in a high-throughput setup). This parallelism is what dropped human genome sequencing cost from ~$100 million to under $1,000. Option C is incorrect — Illumina requires bridge amplification, a form of PCR."

- question: "Why do short-read sequencing platforms like Illumina (producing ~150 bp reads) pose a challenge for assembling a complete genome without a reference sequence?"
  type: multiple-choice
  options:
    - "Short reads have too many sequencing errors per base to be reliably aligned"
    - "Repetitive genomic regions longer than ~150 bp cannot be uniquely spanned by any single read, making it impossible to determine how copies of a repeat connect to flanking unique sequence"
    - "The bridge amplification step is incompatible with repetitive DNA, causing those regions to be underrepresented"
    - "Short reads cannot be extended by the polymerase past their termination length, leaving gaps in coverage"
  answer: 1
  explanation: "If a repeat element appears thousands of times in the genome, a 150 bp read falling entirely within that repeat is identical regardless of which copy it came from. Without a unique sequence spanning across the repeat boundary, assembly algorithms cannot determine how to order the copies or what flanks them. Long-read platforms (PacBio, Oxford Nanopore) with reads of 10–100+ kb can span across most repeats, bridging them to unique flanking sequences and enabling true de novo assembly. This is why long reads are essential for building complete, reference-quality genomes."

- question: "In Illumina sequencing, each cluster on the flow cell contains copies of many different original DNA fragments that were amplified together in the same spot."
  type: true-false
  answer: false
  explanation: "Each cluster contains approximately 1,000 identical copies of ONE original DNA fragment, generated by bridge amplification. A single adapted fragment binds to the flow cell surface, bends over to hybridize to an adjacent oligonucleotide, and is extended to form a double-stranded bridge. This is repeated in a localized PCR-like process until a dense colony of identical copies occupies a small spot. The homogeneity of each cluster is essential — it provides enough identical signal for the camera to reliably detect which fluorescent base was incorporated at each cycle."

- question: "RNA-seq is an application of NGS technology that sequences the transcriptome, providing information about which genes are active and at what levels in a given cell type or condition."
  type: true-false
  answer: true
  explanation: "RNA-seq works by isolating RNA from a sample, converting it to cDNA (reverse transcription), fragmenting and adapting the cDNA, and then sequencing millions of fragments using standard NGS. The number of reads mapping to each gene reflects its expression level. This has transformed transcriptomics — instead of measuring only pre-selected genes (as microarrays do), RNA-seq surveys the entire expressed genome at once, discovers novel transcripts, and detects alternative splicing events. It illustrates how NGS is a platform enabling many applications beyond genomic sequencing."

- question: "Why does Illumina sequencing require bridge amplification before any base reading begins, and what specific problem does it solve?"
  type: short-answer
  answer: "Bridge amplification solves the problem of signal detection sensitivity. A single DNA molecule is too dim to be reliably detected by the flow cell's camera when fluorescently labeled bases are incorporated one at a time. By amplifying each original fragment into a cluster of ~1,000 identical copies, the fluorescent signal from all copies in the cluster fires simultaneously during each imaging cycle, producing a signal strong enough to detect reliably. Without this clonal amplification step, the signal from a single molecule's incorporation event would be indistinguishable from background noise."
  explanation: "This is why NGS chemistry requires library preparation with adapter ligation before the flow cell step — the adapters provide the priming sites for bridge amplification on the flow cell surface. Single-molecule long-read platforms like PacBio and Oxford Nanopore use different signal detection approaches (fluorescence from individual polymerases in zero-mode waveguides, or ion current changes through a nanopore) that are sensitive enough to read individual molecules without clonal amplification — which is how they achieve much longer reads."
```

## Explainer

From your knowledge of PCR and genomics, you understand that DNA can be amplified in vitro and that genomes contain vast amounts of information encoded in nucleotide sequences. The challenge that **next-generation sequencing** (NGS) solves is reading that information at massive scale. Sanger sequencing, the gold standard for decades, reads one fragment at a time and tops out at about 96 reactions per run. NGS platforms read millions to billions of fragments simultaneously, dropping the cost of sequencing a human genome from roughly $100 million (in 2001) to under $1,000.

The most widely used NGS platform, **Illumina sequencing**, works through a method called sequencing by synthesis. First, genomic DNA is fragmented into short pieces (typically 150–300 bp), and short adapter sequences are ligated to both ends. These adapted fragments are washed across a glass slide (flow cell) coated with complementary oligonucleotides, where each fragment binds and is amplified into a tight cluster of identical copies through **bridge amplification** — a localized PCR-like process on the surface. Each cluster contains roughly 1,000 identical copies of one original fragment, providing enough signal to detect. During sequencing, fluorescently labeled nucleotides with reversible terminators are added one at a time. After each incorporation, a camera photographs the entire flow cell, recording which base was added at each cluster. The terminator is then chemically removed, and the next cycle begins. Over hundreds of cycles, the sequence of each cluster is read out base by base.

Other platforms take different approaches. **Ion Torrent** detects the hydrogen ion released each time a nucleotide is incorporated, using a semiconductor chip — essentially a miniaturized pH meter for each well. It is fast and inexpensive but less accurate for homopolymer stretches (runs of the same base). **Long-read technologies** address a fundamental limitation of short-read platforms: when reads are only 150 bp, assembling them into a complete genome is like reconstructing a book from confetti. **PacBio** (Single Molecule Real-Time) watches a single polymerase incorporate fluorescent nucleotides in real time through a tiny well called a zero-mode waveguide, producing reads of 10–25 kb. **Oxford Nanopore** threads single-stranded DNA through a protein pore embedded in a membrane, measuring changes in electrical current as each base passes through, yielding reads that can exceed 100 kb.

The downstream applications of NGS extend far beyond simply reading a genome. **Whole-exome sequencing** targets only the protein-coding regions (~1.5% of the genome), making clinical variant detection affordable. **RNA-seq** sequences the transcriptome, revealing which genes are active and at what levels in a given tissue or condition. **ChIP-seq** identifies where proteins bind across the genome by immunoprecipitating protein-DNA complexes before sequencing. In each case, the raw output is millions of short sequence reads that must be computationally aligned to a reference genome and analyzed for variants, expression levels, or binding peaks. The shift from "one gene at a time" to "all genes at once" has made NGS the central technology platform of modern genomics, clinical genetics, and molecular biology research.
