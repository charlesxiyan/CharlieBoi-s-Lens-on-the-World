---
title: "Common pitfalls and mathematical corrections"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part V — Reference

# Common pitfalls and mathematical corrections

1. Zero correlation is weaker than zero conditional mean; see the quadratic counterexample in Chapter 1.
2. Conditional Gaussian responses may be independent but have different means; do not call them identically distributed.
3. Joint Gaussianity alone does not imply independence; zero cross covariance is also needed.
4. Residuals are not generally iid; their covariance is the residual projection times error variance.
5. RSS alone is not sufficient for the full unknown-coefficient Gaussian model; use the joint statistic with coefficient estimates.
6. The chi-square result requires a projection/eigenvalue or Cochran theorem argument, not merely counting residuals.
7. Student t uses an independent standard normal numerator, not a uniform random variable.
8. Prediction-error distribution does not imply the same conditional distribution of a future observation given its fitted prediction.

---

[← 12. Formula cheat sheets](chapter-12.md) · [Series contents](index.md)
