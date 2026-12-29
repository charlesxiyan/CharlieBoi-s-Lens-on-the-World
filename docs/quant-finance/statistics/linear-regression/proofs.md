---
title: "Proof questions"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part IV — Advanced Mathematical Interview Problems (4)

# Proof questions

<div class="lr-progress"></div>

## P1. Prove that adding an explanatory variable cannot decrease training R-squared

??? success "Show solution"

    Let $Z=(X,x_{new})$. The original RSS is $\min_\beta\|Y-X\beta\|^2$ and expanded RSS is $\min_{\beta,\gamma}\|Y-X\beta-x_{new}\gamma\|^2$. Choosing gamma zero reproduces the original model, so $RSS_Z\le RSS_X$. Both models have intercepts, same observations and positive TSS, hence $R_Z^2=1-RSS_Z/TSS\ge1-RSS_X/TSS=R_X^2$. This need not hold for adjusted or out-of-sample R-squared.

## P2. Prove that Ridge reduces coefficient variance

??? success "Show solution"

    Assume full rank and spherical errors. Let $X^TX=QDQ^T$, $D=\operatorname{diag}(d_j)$, $d_j>0$. The OLS covariance is $\sigma^2QD^{-1}Q^T$ and Ridge covariance is $\sigma^2Q(D+\lambda I)^{-1}D(D+\lambda I)^{-1}Q^T$. Every eigenvalue of the difference divided by variance is

    $$\frac1{d_j}-\frac{d_j}{(d_j+\lambda)^2}=\frac{2d_j\lambda+\lambda^2}{d_j(d_j+\lambda)^2}\ge0.$$

    Therefore Ridge covariance is no larger in PSD order. This does not contradict Gauss–Markov because Ridge is generally biased.

## P3. Find the optimal Ridge parameter in one dimension

??? success "Show solution"

    For $Y=X\beta+\varepsilon$, $X^TX=d>0$, spherical covariance and zero conditional mean, $\hat\beta_\lambda=X^TY/(d+\lambda)$. Bias is $-\lambda\beta/(d+\lambda)$ and variance is $\sigma^2d/(d+\lambda)^2$. Therefore

    $$MSE(\lambda)=\frac{\lambda^2\beta^2+\sigma^2d}{(d+\lambda)^2}.$$

    Differentiating,

    $$\frac{dMSE}{d\lambda}=\frac{2\lambda\beta^2(d+\lambda)-2(\lambda^2\beta^2+\sigma^2d)}{(d+\lambda)^3}=\frac{2d(\lambda\beta^2-\sigma^2)}{(d+\lambda)^3}.$$

    For nonzero beta the derivative changes sign from negative to positive at $\lambda^*=\sigma^2/\beta^2$. For beta zero MSE decreases toward zero as lambda tends to infinity. Larger noise favors stronger regularization; larger true coefficient favors weaker regularization. In practice choose using appropriate estimation or validation.

## P4. Prove factor neutralization is idempotent

??? success "Show solution"

    Let $H=B(B^TB)^{-1}B^T$ for full column rank B and $M=I-H$. Direct multiplication gives $H^2=H$. Then $M^2=I-2H+H^2=I-H=M$. Hence $M^2a=Ma$: repeating the same neutralization changes nothing.

---

[← Advanced interview questions (20)](advanced-interview.md) · [Series contents](index.md) · [12. Formula cheat sheets →](chapter-12.md)
