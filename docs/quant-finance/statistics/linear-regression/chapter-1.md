---
title: "1. Population regression function"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 1. Population regression function

The **population regression function** gives the average response at a given value of the predictor.

$$m(x)=E[Y\mid X=x]$$

For an individual observation, the **error** is the distance from that conditional mean, with its sign preserved.

$$\varepsilon=Y-m(X)$$

Because we have subtracted the conditional mean, the errors average to zero at each value of the predictor.

$$E[\varepsilon\mid X]=0$$

## From conditional mean to covariance

Averaging over all values of the predictor gives $E[\varepsilon]=0$ by the tower property. For integrable products, we can also take the predictor outside the inner conditional expectation.

$$E[X\varepsilon]=E[X E[\varepsilon\mid X]]=0$$

It follows that $\operatorname{Cov}(X,\varepsilon)=0$.

## Why the converse fails

Suppose $X\sim N(0,1)$ and $\varepsilon=X^2-1$. The odd moments of a standard normal variable vanish, so

$$E[X\varepsilon]=E[X^3-X]=0$$

Yet knowing the predictor determines the error exactly.

$$E[\varepsilon\mid X]=X^2-1$$

The error is uncorrelated with the predictor even though its conditional mean varies with the predictor.

## Errors and residuals

An **error** measures the unobserved deviation from the true conditional mean. A **residual** measures the observed deviation from the fitted line. Resample below to see how the fitted line changes while the population line stays fixed.

<div class="lr-lab" data-lab="population"></div>

---

[Series contents](index.md) · [2. Simple linear regression and OLS →](chapter-2.md)
