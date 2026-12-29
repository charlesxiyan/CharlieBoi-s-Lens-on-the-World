---
title: "5. Maximum likelihood estimation"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 5. Maximum likelihood estimation

Under independent Gaussian errors the likelihood is

$$L=(2\pi\sigma^2)^{-n/2}\exp[-Q(\beta_0,\beta_1)/(2\sigma^2)].$$

Taking logarithms gives

$$-n\log(2\pi\sigma^2)/2-Q/(2\sigma^2)$$

For a fixed variance, maximizing this expression over the coefficients minimizes $Q$, giving OLS.

## Estimating the variance

Differentiate with respect to $v=\sigma^2$ and set the derivative to zero.

$$-n/(2v)+RSS/(2v^2)=0$$

For positive RSS, the solution is

$$\hat\sigma^2_{MLE}=RSS/n$$

This estimator is biased downward.

---

[← 4. Variance, covariance and sampling distributions](chapter-4.md) · [Series contents](index.md) · [6. Residuals and estimation of error variance →](chapter-6.md)
