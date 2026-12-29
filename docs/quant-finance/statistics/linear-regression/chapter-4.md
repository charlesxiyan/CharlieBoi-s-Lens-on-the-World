---
title: "4. Variance, covariance and sampling distributions"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 4. Variance, covariance and sampling distributions

From $\hat\beta_1-\beta_1=\sum k_i\varepsilon_i$ and $\hat\beta_0-\beta_0=\sum w_i\varepsilon_i$,

$$\operatorname{Var}(\hat\beta_1\mid X)=\sigma^2\sum k_i^2=\sigma^2/S_{xx}.$$

$$\operatorname{Var}(\hat\beta_0\mid X)=\sigma^2\sum w_i^2=\sigma^2(1/n+\bar X^2/S_{xx}).$$

$$\operatorname{Cov}(\hat\beta_0,\hat\beta_1\mid X)=\sigma^2\sum w_i k_i=-\sigma^2\bar X/S_{xx}.$$

The covariance of each estimate with an individual error is

$$\operatorname{Cov}(\hat\beta_1,\varepsilon_i\mid X)=\sigma^2 k_i$$

$$\operatorname{Cov}(\hat\beta_0,\varepsilon_i\mid X)=\sigma^2w_i$$

Under Gaussian errors the coefficient vector is jointly normal with mean $(\beta_0,\beta_1)^T$ and the covariance given above.

Independence also requires zero covariance. For example, $(Z,2Z)$ is jointly Gaussian but dependent.

<div class="lr-lab" data-lab="spread"></div>

---

[← 3. Gauss–Markov theorem: why OLS is BLUE](chapter-3.md) · [Series contents](index.md) · [5. Maximum likelihood estimation →](chapter-5.md)
