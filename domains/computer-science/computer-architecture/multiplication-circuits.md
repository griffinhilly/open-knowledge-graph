---
id: multiplication-circuits
title: Multiplication Circuit Design
domain: computer-science
course: computer-architecture
prerequisites:
- id: full-adder-and-carry-logic
  type: hard
- id: half-adder-circuit-design
  type: soft
tags:
- multiplier
- arithmetic-circuits
stage: formal-systems
status: validated
---
# Multiplication Circuit Design

## Core Idea
Binary multiplication uses shift-and-add: each multiplier bit masks partial products (via AND), which are accumulated and shifted. Booth's algorithm and other optimizations reduce partial products and improve speed.

## How It's Best Learned
Do one product longhand in binary, then map each row to hardware. For 1011 × 1101 (11 × 13), the partial products are 1011, 0000, 101100 and 1011000. Each is the multiplicand ANDed with one multiplier bit, then shifted. They sum to 10001111, which is 143. Then recode the multiplier 01110 (14) as 16 − 2 to see Booth replace three additions with one subtraction and one addition.

## Common Misconceptions
- The product of two n-bit numbers fits in n bits. (It can need 2n bits; 1111 × 1111 is 225, which is 11100001 in eight bits.)
- Booth's algorithm reduces the work for every multiplier. (Basic radix-2 Booth helps on runs of 1s, but an alternating pattern such as 0101 gives an add or subtract at nearly every bit.)
- Each partial product needs its own multiplier circuit. (Multiplying by one bit is a row of AND gates; the real cost lies in adding the partial products.)
- Unsigned shift-and-add works unchanged on two's complement numbers. (Applied directly to negative operands it gives the wrong 2n-bit product; signed multiplication needs sign extension or Booth recoding.)

## Questions

```yaml
- question: "A hardware multiplier needs to compute 1011 × 01110000 (a multiplicand ANDed with a multiplier that contains a long run of 1s). Why does Booth's algorithm reduce the number of additions required?"
  type: multiple-choice
  options:
    - "It skips multiplier bits that are 0, generating fewer partial products"
    - "It replaces runs of consecutive 1s with a subtraction at the start and an addition at the end of the run"
    - "It converts the operands to two's complement before multiplication"
    - "It generates partial products in parallel rather than sequentially"
  answer: 1
  explanation: "A run of 1s like 01110 represents 16 − 2 = 14. Instead of generating three separate additions (one per 1-bit), Booth's algorithm subtracts the partial product at the run's start and adds it at the run's end — two operations instead of three. The key insight is that consecutive 1s in binary can always be expressed as a difference of two powers of 2, reducing the addition count. Option A describes why multiplication by 0-bits is cheap (trivially true, but not Booth's contribution); options C and D describe unrelated techniques."

- question: "In the shift-and-add multiplication algorithm, what hardware element performs the 'multiply the multiplicand by a single multiplier bit' step?"
  type: multiple-choice
  options:
    - "A full adder, which sums the bit with a carry"
    - "A shift register, which moves the partial product into position"
    - "An AND gate applied to each bit of the multiplicand"
    - "A comparator, which selects between the multiplicand and zero"
  answer: 2
  explanation: "Multiplying any number by a single binary digit is trivial: if the bit is 1, the result is the multiplicand; if 0, the result is 0. This is exactly what an AND gate does — it outputs 1 only when both inputs are 1, so ANDing each bit of the multiplicand with a single multiplier bit either passes the bit through unchanged (multiplier bit = 1) or zeros it out (multiplier bit = 0). The shift register (option B) positions the partial product but doesn't generate it. The full adder (option A) accumulates the partial products but doesn't create them."

- question: "A Wallace tree multiplier is faster than a sequential shift-and-add multiplier because it generates all partial products simultaneously and reduces them in logarithmic time using parallel carry-save adders."
  type: true-false
  answer: true
  explanation: "This is the core architectural tradeoff in hardware multiplication. A sequential shift-and-add approach takes O(n) cycles — one addition per multiplier bit. A Wallace tree generates all n partial products in parallel, then arranges carry-save adders in a tree that reduces them to two numbers in O(log n) depth, before a final fast adder produces the result. The cost is enormous chip area — a tradeoff that makes sense in performance-critical CPU cores where multiplication latency matters."

- question: "Booth's algorithm increases the number of partial products compared to naive shift-and-add, which is why it requires a more complex adder tree."
  type: true-false
  answer: false
  explanation: "This is backwards. Booth's algorithm *reduces* the number of partial products by recoding runs of 1s in the multiplier. Each run of k consecutive 1s normally produces k partial products; Booth's encoding produces at most 2 (a subtraction and an addition), regardless of run length. This is the entire motivation for Booth encoding — fewer partial products means fewer additions, which means faster multiplication."

- question: "Why is binary multiplication fundamentally simpler than decimal multiplication, and how does this simplicity enable an efficient hardware implementation?"
  type: short-answer
  answer: "In binary, each multiplier digit is either 0 or 1 — there are no intermediate cases like 7 × multiplicand that require a separate multiplication table lookup. Multiplying the entire multiplicand by a single binary bit is just an AND gate: bit = 1 passes the multiplicand unchanged, bit = 0 produces all zeros. This means generating each partial product requires only n AND gates (for an n-bit multiplicand), not a lookup table. The full multiplication then reduces to shift-and-add: generate n partial products using AND gates, shift each left by the appropriate position, and sum them with adder circuits."
  explanation: "The reduction from general multiplication to AND-plus-addition is what makes hardware multiplication tractable. Decimal multiplication requires remembering (or computing) products of single digits 0–9, which are complex to implement in hardware. Binary multiplication replaces this with a trivial operation — an AND gate — and delegates all the real work to the adder circuits that already exist in every processor."
```

## Explainer

If you can build a full adder, you already have the core component needed for multiplication. Binary multiplication works exactly like the longhand multiplication you learned in grade school, except it is far simpler because each digit is either 0 or 1. When you multiply 1011 by 1101, you take each bit of the multiplier, multiply it by the entire multiplicand, and shift the result left by the appropriate number of positions. Multiplying any number by a single binary digit is trivial: if the bit is 1, the result is the number itself; if 0, the result is zero. This "multiply by one bit" operation is just an AND gate applied to each bit of the multiplicand.

The **shift-and-add** method implements this directly in hardware. For an n-bit multiplication, you generate n **partial products** — each one is the multiplicand ANDed with one bit of the multiplier, shifted left by that bit's position. Then you add all the partial products together using the adder circuits you already know how to build. A simple implementation uses a single adder and a shift register, processing one multiplier bit per clock cycle: check the lowest multiplier bit, conditionally add the multiplicand to a running accumulator, then shift. After n cycles, the accumulator holds the product. This is slow but uses minimal hardware.

The speed problem is clear: an n-bit multiply takes n addition steps. **Booth's algorithm** is an optimization that reduces the number of additions by looking at pairs of adjacent multiplier bits. When the multiplier contains runs of consecutive 1s (like 01110), Booth's encoding replaces the three separate additions with a subtraction at the start of the run and an addition at the end — turning three operations into two. The key insight is that a string of 1s like 0111...10 equals 1000...00 minus 0000...10, so you can subtract the partial product at the run's start and add at the run's end.

For high-performance processors, even Booth's algorithm isn't fast enough when multiplication must complete in a single cycle. Hardware multipliers use **array multipliers** or **Wallace trees** that generate and sum all partial products simultaneously using massive parallel adder networks. A Wallace tree arranges carry-save adders in a tree structure that reduces n partial products to just two numbers in logarithmic time, then a single fast adder produces the final result. These designs trade enormous chip area for speed — a tradeoff that makes sense inside a modern CPU where multiplication is one of the most performance-critical operations.
