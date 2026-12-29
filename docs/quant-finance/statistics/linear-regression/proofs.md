---
title: "Proof questions"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part IV — Advanced Mathematical Interview Problems

# Proof questions

<div class="lr-progress"></div>

## P1. Prove that adding an explanatory variable cannot decrease training R-squared

??? success "Show solution"

    Let $Z=(X,x_{new})$. Compare the original and expanded residual sums of squares.

    $$\min_\beta\|Y-X\beta\|^2$$

    $$\min_{\beta,\gamma}\|Y-X\beta-x_{new}\gamma\|^2$$

    Choosing gamma zero reproduces the original model, so $RSS_Z\le RSS_X$. Both models include intercepts and use the same observations with positive TSS. Hence

    $$R_Z^2=1-RSS_Z/TSS\ge1-RSS_X/TSS=R_X^2$$

    This need not hold for adjusted or out-of-sample R-squared.

## P2. Prove that Ridge reduces coefficient variance

??? success "Show solution"

    Assume full rank and spherical errors. Write $X^TX=QDQ^T$ with $D=\operatorname{diag}(d_j)$ and $d_j>0$.

    The OLS covariance is $\sigma^2QD^{-1}Q^T$. The Ridge covariance is

    $$\sigma^2Q(D+\lambda I)^{-1}D(D+\lambda I)^{-1}Q^T$$

    Every eigenvalue of the difference divided by variance is

    $$\frac1{d_j}-\frac{d_j}{(d_j+\lambda)^2}=\frac{2d_j\lambda+\lambda^2}{d_j(d_j+\lambda)^2}\ge0.$$

    Therefore Ridge covariance is no larger in PSD order. This does not contradict Gauss–Markov because Ridge is generally biased.

## P3. Find the optimal Ridge parameter in one dimension

??? success "Show solution"

    Assume $Y=X\beta+\varepsilon$ with $X^TX=d>0$, spherical covariance and zero conditional mean. The Ridge estimator is

    $$\hat\beta_\lambda=X^TY/(d+\lambda)$$

    Its bias is $-\lambda\beta/(d+\lambda)$ and its variance is $\sigma^2d/(d+\lambda)^2$. Adding squared bias and variance gives

    $$MSE(\lambda)=\frac{\lambda^2\beta^2+\sigma^2d}{(d+\lambda)^2}.$$

    Differentiating,

    $$\frac{dMSE}{d\lambda}=\frac{2\lambda\beta^2(d+\lambda)-2(\lambda^2\beta^2+\sigma^2d)}{(d+\lambda)^3}=\frac{2d(\lambda\beta^2-\sigma^2)}{(d+\lambda)^3}.$$

    For nonzero beta the derivative changes sign from negative to positive at $\lambda^*=\sigma^2/\beta^2$. For beta zero MSE decreases toward zero as lambda tends to infinity. Larger noise favors stronger regularization; larger true coefficient favors weaker regularization. In practice choose using appropriate estimation or validation.

## P4. Prove factor neutralization is idempotent

??? success "Show solution"

    For a full-column-rank exposure matrix B, define $H=B(B^TB)^{-1}B^T$ and $M=I-H$. Direct multiplication gives $H^2=H$. Consequently

    $$M^2=I-2H+H^2=I-H=M$$

    Applying the residual maker twice gives $M^2a=Ma$. Repeating the same neutralization changes nothing.

---

[← Advanced interview questions (20)](advanced-interview.md) · [Series contents](index.md) · [12. Formula cheat sheets →](chapter-12.md)
