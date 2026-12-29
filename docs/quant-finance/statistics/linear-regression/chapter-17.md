---
title: "17. Generalized Least Squares"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 17. Generalized Least Squares

GLS allows correlated errors with positive definite covariance $\Omega$. Its objective is

$$(Y-X\beta)^T\Omega^{-1}(Y-X\beta)$$

Setting the gradient $-2X^T\Omega^{-1}Y+2X^T\Omega^{-1}X\beta$ to zero gives

$$\hat\beta_{GLS}=(X^T\Omega^{-1}X)^{-1}X^T\Omega^{-1}Y.$$

Use the Cholesky decomposition $\Omega=LL^T$ and multiply the model by $L^{-1}$. The transformed covariance becomes

$$L^{-1}\Omega L^{-T}=I$$

GLS therefore amounts to OLS on whitened data. Writing $A=(X^T\Omega^{-1}X)^{-1}X^T\Omega^{-1}$ gives

$$\operatorname{Cov}(\hat\beta_{GLS}\mid X)=A\Omega A^T=(X^T\Omega^{-1}X)^{-1}.$$

By Gauss–Markov on whitened data, GLS is BLUE for known covariance and zero conditional mean. WLS is the diagonal special case; OLS is the scalar identity special case. Estimating unknown covariance gives feasible GLS (FGLS).

<div class="lr-lab" data-lab="covariance"></div>

---

[← 16. Weighted Least Squares](chapter-16.md) · [Series contents](index.md) · [18. Ridge, Lasso and Elastic Net →](chapter-18.md)
