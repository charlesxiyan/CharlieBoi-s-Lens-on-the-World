---
title: "2. Simple linear regression and OLS"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 2. Simple linear regression and OLS

Assume $Y_i=\beta_0+\beta_1X_i+\varepsilon_i$, fixed design (or condition on the full design), $E[\varepsilon\mid X]=0$, $\operatorname{Cov}(\varepsilon\mid X)=\sigma^2 I$, and nonconstant predictors. Gaussian errors are an additional assumption for exact inference, not for BLUE. Conditional responses have different means and need not be identically distributed.

Minimize $Q(b_0,b_1)=\sum_i(Y_i-b_0-b_1X_i)^2$. Differentiation yields $\sum_i e_i=0$ and $\sum_i X_i e_i=0$. The first equation gives $b_0=\bar Y-b_1\bar X$. Define $x_i=X_i-\bar X$, $y_i=Y_i-\bar Y$, $S_{xx}=\sum x_i^2$, $S_{xy}=\sum x_i y_i$, $S_{yy}=\sum y_i^2$. Substitution into the second equation gives $S_{xy}-b_1S_{xx}=0$. Thus

$$\boxed{\hat\beta_1=S_{xy}/S_{xx},\qquad \hat\beta_0=\bar Y-\hat\beta_1\bar X.}$$

The fitted line passes through $(\bar X,\bar Y)$, and residuals are orthogonal to the intercept, predictor and fitted values.

<div class="lr-lab" data-lab="error"></div>

---

[← 1. Population regression function](chapter-1.md) · [Series contents](index.md) · [3. Gauss–Markov theorem: why OLS is BLUE →](chapter-3.md)
