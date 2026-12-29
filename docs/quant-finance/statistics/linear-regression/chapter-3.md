---
title: "3. Gauss–Markov theorem: why OLS is BLUE"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 3. Gauss–Markov theorem: why OLS is BLUE

Define the slope weights $k_i=x_i/S_{xx}$ and the intercept weights $w_i=1/n-\bar X k_i$. Both estimates are linear combinations of the observations.

$$\hat\beta_1=\sum k_iY_i,\qquad \hat\beta_0=\sum w_iY_i$$

Centering gives $\sum x_i=0$ and $\sum x_iX_i=S_{xx}$. These imply the following identities for the slope weights and the intercept weights respectively.

$$\sum k_i=0,\qquad \sum k_iX_i=1$$

$$\sum w_i=1,\qquad \sum w_iX_i=0$$

Substituting the true model into the two weighted sums now establishes unbiasedness.

## Comparing variances

Any other linear unbiased slope estimator has weights $k_i+d_i$ with $\sum d_i=\sum d_iX_i=0$. Consequently $\sum k_id_i=0$ and

$$\operatorname{Var}(\tilde\beta_1\mid X)=\sigma^2\sum(k_i+d_i)^2=\operatorname{Var}(\hat\beta_1\mid X)+\sigma^2\sum d_i^2.$$

For the intercept, alternative weights $w_i+d_i$ satisfy the same zero constraints, hence $\sum w_id_i=0$ and the identical variance argument applies. OLS is best among linear unbiased estimators; biased estimators such as Ridge may achieve lower MSE.

---

[← 2. Simple linear regression and OLS](chapter-2.md) · [Series contents](index.md) · [4. Variance, covariance and sampling distributions →](chapter-4.md)
