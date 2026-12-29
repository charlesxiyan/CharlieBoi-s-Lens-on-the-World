---
title: "16. Weighted Least Squares"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 16. Weighted Least Squares

For uncorrelated errors with unequal variances, choose $w_i=1/\sigma_i^2$ and $W=\operatorname{diag}(w_i)$. Minimize

$$Q(\beta)=\sum_iw_i(Y_i-X_i^T\beta)^2=(Y-X\beta)^TW(Y-X\beta).$$

The gradient $-2X^TWY+2X^TWX\beta$ vanishes at $X^TWX\hat\beta=X^TWY$. Thus

$$\boxed{\hat\beta_{WLS}=(X^TWX)^{-1}X^TWY}.$$

Equivalently, transform the response, design and errors together.

$$\begin{gathered}Y^*=W^{1/2}Y\\X^*=W^{1/2}X\\\varepsilon^*=W^{1/2}\varepsilon\end{gathered}$$

For $W=\Omega^{-1}$, the transformed covariance is the identity. WLS is OLS on these transformed observations.

Weights reflect assumed precision. A large observed residual alone does not justify a small weight.

<div class="lr-lab" data-lab="weights"></div>

---

[← 15. Heteroscedasticity and robust standard errors](chapter-15.md) · [Series contents](index.md) · [17. Generalized Least Squares →](chapter-17.md)
