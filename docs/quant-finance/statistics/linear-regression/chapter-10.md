---
title: "10. Matrix formulation"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 10. Matrix formulation

Consider $Y=X\beta+\varepsilon$ with $X$ an $n\times p$ full-column-rank matrix and $n>p$. We minimize

$$(Y-Xb)^T(Y-Xb)$$

The gradient $-2X^TY+2X^TXb$ and positive definite Hessian $2X^TX$ give

$$\hat\beta=(X^TX)^{-1}X^TY=\beta+A\varepsilon,\quad A=(X^TX)^{-1}X^T.$$

The estimator has conditional mean $E[\hat\beta\mid X]=\beta$ and conditional covariance

$$\operatorname{Cov}(\hat\beta\mid X)=\sigma^2AA^T=\sigma^2(X^TX)^{-1}$$

Gaussian errors imply a multivariate normal sampling distribution.

## Matrix Gauss–Markov theorem

Any linear unbiased estimator $CY$ satisfies $CX=I$. Set $D=C-A$. Then $DX=0$, which implies $AD^T=0$ and $DA^T=0$.

The difference in covariance matrices is positive semidefinite.

$$\operatorname{Cov}(CY\mid X)-\operatorname{Cov}(AY\mid X)=\sigma^2DD^T\succeq0$$

This proves the matrix form of Gauss–Markov.

## Fitted values and residuals

Define the hat matrix and the residual maker.

$$H=X(X^TX)^{-1}X^T,\qquad M=I-H$$

Direct multiplication shows that both matrices are symmetric and idempotent.

$$H^T=H,\qquad H^2=H$$

$$M^T=M,\qquad M^2=M$$

Their projections are orthogonal, so $HM=0$ and $MX=0$.

The eigenvalues of a symmetric idempotent matrix are zero or one. Its trace therefore equals its rank. Here

$$\operatorname{tr}(H)=\operatorname{tr}((X^TX)^{-1}X^TX)=p$$

The ranks of $H,M$ are consequently $p,n-p$, respectively.

The residual vector $e=MY=M\varepsilon$ satisfies $X^Te=0$ and has covariance

$$\operatorname{Cov}(e\mid X)=\sigma^2M$$

Each leverage $h_{ii}$ lies in $[0,1]$. The leverages sum to $p$.

## Why RSS has a chi-square distribution

Diagonalize the residual maker using an orthogonal matrix $Q$.

$$M=Q\operatorname{diag}(I_{n-p},0_p)Q^T$$

Under Gaussian errors, the rotated and standardized errors satisfy $Z=Q^T\varepsilon/\sigma\sim N(0,I)$. The quadratic form reduces to a sum of independent squared standard normals.

$$RSS/\sigma^2=\varepsilon^TM\varepsilon/\sigma^2=\sum_{j=1}^{n-p}Z_j^2\sim\chi^2_{n-p}$$

The coefficient estimates and residuals have zero cross-covariance.

$$\operatorname{Cov}(A\varepsilon,M\varepsilon\mid X)=\sigma^2AM=0$$

Joint Gaussianity then gives independence of the coefficients and the residual vector, and hence of the coefficients and RSS.

For coefficient t intervals, use $s^2=RSS/(n-p)$ and

$$SE_j=s\sqrt{[(X^TX)^{-1}]_{jj}}$$

<div class="lr-lab" data-lab="projection"></div>

---

[← 9. Confidence and prediction intervals](chapter-9.md) · [Series contents](index.md) · [13. Multiple Linear Regression →](chapter-13.md)
