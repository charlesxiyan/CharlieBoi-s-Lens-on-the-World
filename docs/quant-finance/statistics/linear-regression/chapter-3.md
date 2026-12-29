---
title: "3. Gauss–Markov theorem: why OLS is BLUE"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 3. Gauss–Markov theorem: why OLS is BLUE

Let $k_i=x_i/S_{xx}$ and $w_i=1/n-\bar X k_i$. Then $\hat\beta_1=\sum k_iY_i$, $\hat\beta_0=\sum w_iY_i$. Since $\sum x_i=0$ and $\sum x_iX_i=S_{xx}$, we have $\sum k_i=0$, $\sum k_iX_i=1$, $\sum w_i=1$, $\sum w_iX_i=0$. These identities establish unbiasedness by substitution of the true model.

Any other linear unbiased slope estimator has weights $k_i+d_i$ with $\sum d_i=\sum d_iX_i=0$. Consequently $\sum k_id_i=0$ and

$$\operatorname{Var}(\tilde\beta_1\mid X)=\sigma^2\sum(k_i+d_i)^2=\operatorname{Var}(\hat\beta_1\mid X)+\sigma^2\sum d_i^2.$$

For the intercept, alternative weights $w_i+d_i$ satisfy the same zero constraints, hence $\sum w_id_i=0$ and the identical variance argument applies. OLS is best among linear unbiased estimators; biased estimators such as Ridge may achieve lower MSE.

---

[← 2. Simple linear regression and OLS](chapter-2.md) · [Series contents](index.md) · [4. Variance, covariance and sampling distributions →](chapter-4.md)
