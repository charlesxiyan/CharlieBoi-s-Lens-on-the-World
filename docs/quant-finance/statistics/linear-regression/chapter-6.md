---
title: "6. Residuals and estimation of error variance"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 6. Residuals and estimation of error variance

$$e_i=\varepsilon_i-\bar\varepsilon-x_i\sum_j k_j\varepsilon_j.$$

Since $\operatorname{Cov}(\bar\varepsilon,\sum k_j\varepsilon_j)=0$, expanding the covariance gives

$$\operatorname{Cov}(e_i,e_j\mid X)=\sigma^2(\delta_{ij}-1/n-x_ix_j/S_{xx}).$$

Thus residuals are neither generally independent nor identically distributed. For $i=j$, the variance is $\sigma^2(1-1/n-x_i^2/S_{xx})$.

To compare a candidate line with the fitted line, write

$$Y_i-b_0-b_1X_i=e_i+(\hat\beta_0-b_0)+(\hat\beta_1-b_1)X_i$$

Squaring and summing eliminates the cross term by the normal equations, giving

$$Q(b)=RSS+n[(\hat\beta_0-b_0)+\bar X(\hat\beta_1-b_1)]^2+S_{xx}(\hat\beta_1-b_1)^2.$$

The factorization theorem establishes joint sufficiency of $(\hat\beta_0,\hat\beta_1,RSS)$ for $(\beta_0,\beta_1,\sigma^2)$; RSS alone is not sufficient for the full model with unknown coefficients. It is sufficient for variance in the residual-only experiment.

## Degrees of freedom

The residual projection has rank $n-2$, as shown in Chapter 10. Under Gaussian errors this gives

$$RSS/\sigma^2\sim\chi^2_{n-2}$$

The corresponding expectation holds even without normality.

$$E[RSS]=(n-2)\sigma^2$$

Consequently the unbiased variance estimator is

$$s^2=RSS/(n-2)$$

The variance MLE has bias $-2\sigma^2/n$.

---

[← 5. Maximum likelihood estimation](chapter-5.md) · [Series contents](index.md) · [7. Statistical inference →](chapter-7.md)
