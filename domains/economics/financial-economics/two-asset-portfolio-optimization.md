---
id: two-asset-portfolio-optimization
title: Two-Asset Portfolio Optimization
domain: economics
course: financial-economics
prerequisites:
- id: mean-variance-optimization
  type: hard
- id: correlation-covariance-assets
  type: hard
- id: diversification-benefits-correlated
  type: soft
- id: correlation-and-covariance-matrices
  type: soft
builds-toward:
- efficient-frontier-construction
tags:
- portfolio-theory
- optimization
- diversification
stage: formal-systems
status: validated
---
# Two-Asset Portfolio Optimization

## Core Idea
For two assets, the minimum-variance portfolio weight allocation depends on their variances and correlation. Frontier portfolios are parameterized by expected return; as correlation decreases, diversification benefits increase, pulling the frontier inward.

## How It's Best Learned
Compute the minimum-variance portfolio for two stocks with different correlations. Plot efficient frontiers for high, zero, and negative correlation to visualize diversification benefits.

## Common Misconceptions
- Portfolio variance is the weighted average of the two assets' variances. (Portfolio variance is w²σ₁² + (1−w)²σ₂² + 2w(1−w)σ₁σ₂ρ, which squares the weights and depends on the correlation ρ.)
- Combining two assets lowers risk only if their correlation is negative. (Any correlation below +1 makes the portfolio's standard deviation smaller than the weighted average of the two standard deviations; negative correlation makes the reduction larger.)
- The minimum-variance portfolio puts all its weight in the less risky asset. (When ρ is below σ₁/σ₂, with asset 1 the less risky, adding some of the riskier asset lowers variance further because the two assets' movements partly offset.)
- Every portfolio on the two-asset curve is efficient. (Only the part above the minimum-variance point is efficient; each point below it is dominated by a portfolio with the same risk and a higher expected return.)

## Questions

```yaml
- question: "Two assets have equal expected returns, equal standard deviations of 20%, and a correlation of 0.5. An investor calculates the portfolio variance as (0.5)²(0.04) + (0.5)²(0.04) = 0.02, assuming no interaction between assets. Why is this calculation wrong?"
  type: multiple-choice
  options:
    - "It's correct — equal weights produce a simple average of the variances"
    - "It ignores the covariance term; the true portfolio variance includes 2·w·(1−w)·σ₁·σ₂·ρ, which is zero only when ρ = 0"
    - "It uses the wrong weights — the minimum-variance weights are not 50/50"
    - "It should multiply by 2 to account for holding two assets instead of one"
  answer: 1
  explanation: "Portfolio variance is NOT the weighted average of individual variances. The correct formula is σₚ² = w²σ₁² + (1−w)²σ₂² + 2w(1−w)σ₁σ₂ρ. Dropping the third term is the same as assuming ρ = 0. With ρ = 0.5, that term is 2(0.5)(0.5)(0.2)(0.2)(0.5) = 0.01, so the true variance is 0.02 + 0.01 = 0.03, about 17.3% volatility. That is still below the 0.04 variance of either asset alone, because with ρ < 1 the covariance term is smaller than it would be at ρ = 1. Omitting the covariance term misstates risk whenever the assets are correlated."

- question: "As the correlation between two assets decreases from +1 to −1, what happens to the portfolio frontier plotted in mean–standard-deviation space?"
  type: multiple-choice
  options:
    - "It shifts rightward, increasing risk at every return level"
    - "It flattens into a horizontal line, since expected returns don't change"
    - "It bows further leftward, offering lower portfolio variance at every return level"
    - "It collapses to a single point representing the risk-free rate"
  answer: 2
  explanation: "The covariance term 2w(1−w)σ₁σ₂ρ decreases as ρ falls, reducing portfolio variance for any given weight allocation. In the limit ρ = −1, a zero-variance portfolio is achievable. Visually, as correlation decreases, the frontier bows further to the left in mean-SD space — meaning investors can achieve the same expected return at lower risk, or more return at the same risk. This leftward bow is the geometric representation of diversification benefit. At ρ = +1, there's no bow at all — the frontier is a straight line, and holding both assets gives no variance reduction."

- question: "A portfolio that lies below the minimum-variance point on the two-asset frontier is dominated: you could achieve a higher expected return with the same risk."
  type: true-false
  answer: true
  explanation: "The minimum-variance portfolio is the leftmost point of the frontier curve. Portfolios above it (higher expected return for similar or slightly higher risk) are efficient. Portfolios below it are inefficient — for any such portfolio, you could hold the portfolio above the minimum-variance point that has the same risk and a higher expected return. No rational mean-variance investor would choose a dominated portfolio."

- question: "When two assets have perfect positive correlation (ρ = 1), combining them in any proportion still reduces portfolio variance below the variance of the lower-variance asset."
  type: true-false
  answer: false
  explanation: "At ρ = 1, the portfolio standard deviation is exactly the weighted average of the individual standard deviations: σₚ = w·σ₁ + (1−w)·σ₂. There is no diversification benefit whatsoever. Portfolios lie on a straight line between the two assets in mean–standard-deviation space — portfolio variance is bounded below by the lower-variance asset's variance (achieved by putting all weight there), but no intermediate combination reduces risk below the lower individual variance. The leftward bow in the frontier disappears entirely at ρ = 1."

- question: "Why is portfolio variance less than the weighted average of the individual variances when the two assets have correlation less than 1? Identify the key term in the variance formula."
  type: short-answer
  answer: "The portfolio variance formula is σₚ² = w²σ₁² + (1−w)²σ₂² + 2w(1−w)σ₁σ₂ρ. When ρ < 1, the cross-term 2w(1−w)σ₁σ₂ρ is smaller than it would be at ρ = 1, so the total variance is less than the weighted average of σ₁² and σ₂². The lower the correlation, the smaller this term, and the greater the variance reduction — reaching zero variance when ρ = −1."
  explanation: "At ρ = 1, the portfolio variance equals [wσ₁ + (1−w)σ₂]² — exactly the square of the weighted-average standard deviation, meaning no benefit from combining. For ρ < 1, the cross-term shrinks, pulling variance below that level. This is the mathematical basis of diversification: combining assets whose returns are not perfectly correlated (the typical case) produces a portfolio with less variance than a naive weighted-average calculation would suggest."
```

## Explainer

From mean-variance optimization, you know that a rational investor cares only about the expected return and variance of their portfolio, and from your study of correlation and covariance between assets, you know that combining assets with imperfect correlation reduces total portfolio variance even when each asset individually is risky. The two-asset case makes these ideas fully concrete before extending to the full efficient frontier.

Suppose you have two assets with expected returns μ₁ and μ₂, standard deviations σ₁ and σ₂, and correlation ρ. You invest weight w in asset 1 and (1−w) in asset 2. The portfolio's expected return is simply the weighted average: μₚ = wμ₁ + (1−w)μ₂. But the portfolio's variance is not the weighted average of the individual variances — it is: σₚ² = w²σ₁² + (1−w)²σ₂² + 2w(1−w)σ₁σ₂ρ. The last term — the covariance contribution — is the engine of diversification. When ρ < 1, this cross-term is smaller than it would be if returns were perfectly correlated, so σₚ² is less than the weighted average of the individual variances.

The **minimum-variance portfolio** is the weight allocation w* that minimizes σₚ². Taking the derivative of σₚ² with respect to w and setting it to zero yields: w* = (σ₂² − σ₁σ₂ρ) / (σ₁² + σ₂² − 2σ₁σ₂ρ). This formula rewards assets whose returns are dissimilar from the other asset — the lower the correlation, the more weight shifts toward the asset with higher variance. As ρ approaches −1 (perfect negative correlation), it becomes possible to construct a portfolio with zero variance — a risk-free combination from two risky assets. As ρ approaches +1, the assets move in lockstep and no diversification is possible; the "frontier" collapses to a straight line between the two assets in expected-return/standard-deviation space.

Plotting the full set of achievable portfolios as w varies from 0 to 1 traces out the **portfolio frontier** — a curve in mean-standard-deviation space that bows leftward, toward lower volatility, when ρ < 1. The leftward bow is the visual representation of diversification: the portfolio frontier offers more return per unit of risk than any individual asset. The minimum-variance portfolio is the leftmost point of this curve. Portfolios on the upper portion of the curve (above the minimum-variance point) are **efficient** — they offer the maximum expected return for a given level of risk. Portfolios below that point are dominated: you could get more return with the same risk by holding a different combination. This geometry — and the intuition that correlation drives the shape of the frontier — is the foundation you will need to construct the full efficient frontier with N assets.
