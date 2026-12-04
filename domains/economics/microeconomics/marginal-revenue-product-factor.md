---
id: marginal-revenue-product-factor
title: 'Marginal Revenue Product: Derived Demand for Inputs'
domain: economics
course: microeconomics
prerequisites:
- id: total-average-marginal-product-labor
  type: hard
- id: profit-maximization-microeconomics
  type: hard
tags:
- factor-demand
- derived-demand
- labor-demand
stage: formal-systems
status: validated
---

# Marginal Revenue Product: Derived Demand for Inputs

## Core Idea
Marginal Revenue Product (MRP) is the additional revenue a firm gains from hiring one more unit of a factor. MRP = MP × Price of output (or MR in imperfect competition). A profit-maximizing firm hires workers until MRP equals the wage, and more generally hires factors until MRP equals factor price. This links factor demand to output demand, explaining why input demand is 'derived' from output demand.

## How It's Best Learned
Build a hiring table. Give workers one to five marginal products of 10, 8, 6, 4 and 2 units, an output price of $15 and a wage of $70. MRP is $150, $120, $90, $60 and $30, so the firm hires three workers. Then cut the price to $10 (the firm hires two), and separately raise every MP by 50% at the $15 price (it hires four).

## Common Misconceptions
- MRP is the same as marginal product. (MP counts extra units of output; MRP turns them into revenue by multiplying by price, or by marginal revenue when the firm has market power.)
- Higher worker productivity means firms need fewer workers. (With the output price and wage unchanged, a higher MP raises MRP, so more workers pass the MRP ≥ wage test.)
- A firm should keep hiring until the revenue from its workers covers the total wage bill. (The hiring rule is marginal: hire the next worker while that worker's MRP is at least the wage.)
- Labor demand depends on wages and productivity alone. (Labor demand is derived from product demand, so a fall in the output price lowers MRP and labor demand even when MP and the wage are unchanged.)

## Questions

```yaml
- question: "A new technology improves each worker's marginal product by 30%, while the output price and wage both remain unchanged. What happens to the firm's demand for labor?"
  type: multiple-choice
  options:
    - "Labor demand decreases — each worker produces more, so fewer workers are needed to reach the same output"
    - "Labor demand stays unchanged — workers' wages didn't change, so the hiring decision is the same"
    - "Labor demand increases — higher marginal product raises MRP, so more workers now pass the MRP ≥ W hiring threshold"
    - "Labor demand is unaffected by productivity changes; only the wage determines how many workers to hire"
  answer: 2
  explanation: "MRP = MP × P. If MP rises by 30% and P is unchanged, MRP rises by 30% for every worker. Workers who previously had MRP just below the wage now have MRP above it — they are worth hiring. Workers already hired generate even more value. Both effects push the firm to demand more labor. Option A is the common misconception that higher productivity reduces employment; in a competitive labor market, higher productivity raises MRP (the value of hiring), which increases the incentive to hire. The labor demand curve (which is the MRP curve) shifts rightward."

- question: "A construction firm currently hires 20 workers, paying each $80/day, and the 20th worker generates exactly $80 in MRP. Suddenly housing demand collapses and the price of new homes falls by 40%. Assuming wages stay at $80 and marginal products are unchanged, what should the firm do?"
  type: multiple-choice
  options:
    - "Keep hiring 20 workers — the wage hasn't changed, so the hiring decision is unchanged"
    - "Hire more workers to compensate for lost revenue by increasing total production"
    - "Reduce the workforce — the MRP of each worker falls roughly 40%, dropping below the $80 wage"
    - "Fire all workers — when output prices fall, no labor can be profitable"
  answer: 2
  explanation: "MRP = MP × P. If P falls by 40%, MRP falls by roughly 40% at every employment level — for the 20th worker, from $80 to about $48. At a wage of $80, that worker and others near the margin are no longer worth their cost (MRP < W), so the firm should reduce its workforce until MRP again equals the wage. This illustrates derived demand in action: a collapse in the output market (housing) directly depresses labor demand through the MRP formula, even though labor productivity (MP) and the wage are unchanged. The product market and factor market are inseparably connected through MRP."

- question: "The marginal revenue product (MRP) curve for labor is the firm's demand curve for labor — the curve that directly determines how many workers the firm wants to hire at any given wage."
  type: true-false
  answer: true
  explanation: "The MRP curve and the labor demand curve are the same thing. At any wage W, the profit-maximizing firm hires workers up to the point where MRP = W. For wages above the current MRP, it doesn't hire more; for wages below, it hires until MRP falls to equal the wage. Reading the MRP curve at each wage level tells you exactly how many workers the firm demands — which is the definition of a demand curve. Anything that shifts MRP (output price changes, productivity shifts) shifts the labor demand curve directly."

- question: "A firm should hire workers until the total revenue generated by its workers equals the total wage bill — this ensures the firm's labor costs are fully covered by labor's output."
  type: true-false
  answer: false
  explanation: "The correct hiring rule is MRP = W (marginal, not total). Hiring until total revenue = total wage costs would systematically over-hire: it keeps adding workers whose MRP is below the wage until the infra-marginal profit on earlier workers (whose MRP exceeds the wage) is used up. The profit-maximizing rule is to hire each additional worker as long as the marginal value of that worker (MRP) exceeds the marginal cost (wage), and stop when MRP = W. This is exactly analogous to the output rule P = MC — always compare marginal values, not totals."

- question: "Explain in your own words why labor demand is called 'derived demand.' Use a specific example to show how a change in the product market flows through to the number of workers a firm wants to hire."
  type: short-answer
  answer: "Labor demand is 'derived' because firms don't want workers for their own sake — they want the output workers produce, and only value workers as long as that output can be sold profitably. The channel is MRP = MP × P: a change in output price P directly changes the MRP of every worker, shifting the labor demand curve. For example, if demand for electric vehicles surges and car prices rise, the MRP of auto assembly workers rises (the same assembly work now generates more revenue per unit), and automakers demand more workers even if wages are unchanged. Conversely, if oil prices collapse and fewer oil rigs are profitable, MRP for rig workers falls and firms lay off workers — not because workers became less productive, but because their output became less valuable. The product market drives the factor market."
  explanation: "This linkage is why recessions in goods markets translate into unemployment: falling output prices depress MRP across industries simultaneously, reducing labor demand economy-wide. It also explains why productivity improvements tend to raise wages in competitive labor markets — higher MP raises MRP, which shifts the labor demand curve outward, bidding up wages. Understanding derived demand is essential for connecting product market analysis to labor market outcomes."
```

## Explainer

You've already learned two things from your prerequisites. First, **marginal product of labor** (MPL) tells you how much additional output the next worker produces — it rises at first but eventually falls due to diminishing returns. Second, from profit maximization, you know that firms equate marginal benefit to marginal cost for every decision. MRP applies that same logic to hiring: the "marginal benefit" of hiring a worker is the additional revenue that worker's output generates. Connecting these two ideas gives you the foundation for all of factor market analysis.

**Marginal Revenue Product** = MPL × P (in a competitive output market). If the tenth worker produces 8 extra units of output, and each unit sells for $15, then MRP = $120. The firm should hire this worker as long as the wage is less than or equal to $120. If the wage is $100, hire. If the wage is $150, don't. The profit-maximizing hiring rule is: **hire until MRP = W** (wage). This is the factor-market analog of the output-market rule P = MC — the firm equates the marginal value of a resource to its marginal cost.

This rule generates the firm's **labor demand curve**. As more workers are hired, MPL falls (diminishing returns), so MRP falls. At higher wages, fewer workers pass the MRP ≥ W test, and the firm demands less labor. The downward-sloping MRP curve is literally the firm's demand curve for labor. Anything that shifts it — a change in output price, a technological improvement that raises MPL, or a demand boom that raises the product price — shifts labor demand.

That last point explains **derived demand**: labor demand is derived from product demand. A construction company doesn't want workers for their own sake — it wants the houses they produce, and only as long as those houses sell profitably. If housing demand falls, output prices drop, MRP falls, and the firm demands fewer construction workers. If housing demand surges, MRP rises and firms compete aggressively to hire workers. Factor markets and product markets are inseparable — a price change in one propagates directly through MRP into the other.

In imperfect competition, the formula adjusts: MRP = MPL × MR, where MR is marginal revenue rather than price. Since a monopolist's MR < P, its MRP is lower than a competitive firm's MRP at every employment level. This means a monopolist in the product market hires less labor at any given wage than a competitive industry would — an insight that connects market structure to income distribution.
