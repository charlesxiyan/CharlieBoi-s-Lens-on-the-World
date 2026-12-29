---
title: "1. Population regression function"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 1. Population regression function

The population regression function is $m(x)=E[Y\mid X=x]$. Define $\varepsilon=Y-m(X)$. By construction, $E[\varepsilon\mid X]=0$. The tower property gives $E[\varepsilon]=0$ and, for integrable products, $E[X\varepsilon]=E[X E[\varepsilon\mid X]]=0$. Hence $\operatorname{Cov}(X,\varepsilon)=0$. The converse is false: if $X\sim N(0,1)$ and $\varepsilon=X^2-1$, then $E[X\varepsilon]=E[X^3-X]=0$, but $E[\varepsilon\mid X]=X^2-1$. Errors are unobserved deviations from the true mean; residuals are observed deviations from the fitted mean.

<div class="lr-lab" data-lab="population"></div>

---

[Series contents](index.md) · [2. Simple linear regression and OLS →](chapter-2.md)
