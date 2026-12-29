---
title: "2. Simple linear regression and OLS"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 2. Simple linear regression and OLS

We model each response as

$$Y_i=\beta_0+\beta_1X_i+\varepsilon_i$$

Treat the nonconstant predictors as fixed, or condition on the full design. Assume $E[\varepsilon\mid X]=0$ and $\operatorname{Cov}(\varepsilon\mid X)=\sigma^2 I$.

Gaussian errors allow exact inference. The BLUE result holds without normality. Conditional responses can have different means and need not be identically distributed.

## Finding the least-squares line

Choose the intercept and slope to minimize the sum of squared residuals.

$$Q(b_0,b_1)=\sum_i(Y_i-b_0-b_1X_i)^2$$

Differentiating with respect to the two coefficients gives the normal equations.

$$\sum_i e_i=0,\qquad \sum_i X_i e_i=0$$

The first equation determines the intercept, $b_0=\bar Y-b_1\bar X$.

## Centering the data

Write $x_i=X_i-\bar X$ and $y_i=Y_i-\bar Y$. Define the centered sums

$$\begin{gathered}S_{xx}=\sum x_i^2\\S_{xy}=\sum x_i y_i\\S_{yy}=\sum y_i^2\end{gathered}$$

Substitute the intercept into the second normal equation. The remaining equation is

$$S_{xy}-b_1S_{xx}=0$$

Solving for the slope and then the intercept gives

$$\boxed{\hat\beta_1=S_{xy}/S_{xx},\qquad \hat\beta_0=\bar Y-\hat\beta_1\bar X.}$$

The fitted line passes through $(\bar X,\bar Y)$, and residuals are orthogonal to the intercept, predictor and fitted values.

<div class="lr-lab" data-lab="error"></div>

---

[← 1. Population regression function](chapter-1.md) · [Series contents](index.md) · [3. Gauss–Markov theorem: why OLS is BLUE →](chapter-3.md)
