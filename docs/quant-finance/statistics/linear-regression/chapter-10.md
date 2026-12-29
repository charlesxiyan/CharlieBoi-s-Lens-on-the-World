---
title: "10. Matrix formulation"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 10. Matrix formulation

Let $Y=X\beta+\varepsilon$, $X$ an $n\times p$ full-column-rank matrix, $n>p$. Minimize $(Y-Xb)^T(Y-Xb)$. Gradient $-2X^TY+2X^TXb$ and positive definite Hessian $2X^TX$ give

$$\hat\beta=(X^TX)^{-1}X^TY=\beta+A\varepsilon,\quad A=(X^TX)^{-1}X^T.$$

Thus $E[\hat\beta\mid X]=\beta$ and $\operatorname{Cov}(\hat\beta\mid X)=\sigma^2AA^T=\sigma^2(X^TX)^{-1}$. Gaussian errors imply a multivariate normal sampling distribution.

For any linear unbiased estimator $CY$, $CX=I$. Set $D=C-A$; then $DX=0$, $AD^T=0$, and $DA^T=0$. Therefore $\operatorname{Cov}(CY\mid X)-\operatorname{Cov}(AY\mid X)=\sigma^2DD^T\succeq0$, proving matrix Gauss–Markov.

Define $H=X(X^TX)^{-1}X^T$, $M=I-H$. Direct multiplication gives $H^T=H$, $H^2=H$, $M^T=M$, $M^2=M$, $HM=0$, $MX=0$. The eigenvalues of a symmetric idempotent matrix are zero or one. Since $\operatorname{tr}(H)=\operatorname{tr}((X^TX)^{-1}X^TX)=p$, ranks of $H,M$ are $p,n-p$. Residuals $e=MY=M\varepsilon$ satisfy $X^Te=0$ and $\operatorname{Cov}(e\mid X)=\sigma^2M$. Leverage $h_{ii}$ lies in $[0,1]$ and sums to $p$.

Diagonalize $M=Q\operatorname{diag}(I_{n-p},0_p)Q^T$ with orthogonal $Q$. Under Gaussian errors $Z=Q^T\varepsilon/\sigma\sim N(0,I)$, hence $RSS/\sigma^2=\varepsilon^TM\varepsilon/\sigma^2=\sum_{j=1}^{n-p}Z_j^2\sim\chi^2_{n-p}$. Also $\operatorname{Cov}(A\varepsilon,M\varepsilon\mid X)=\sigma^2AM=0$. Joint Gaussianity gives independence of coefficients and residual vector, and hence RSS. General coefficient t intervals use $s^2=RSS/(n-p)$ and $SE_j=s\sqrt{[(X^TX)^{-1}]_{jj}}$.

<div class="lr-lab" data-lab="projection"></div>

---

[← 9. Confidence and prediction intervals](chapter-9.md) · [Series contents](index.md) · [13. Multiple Linear Regression →](chapter-13.md)
