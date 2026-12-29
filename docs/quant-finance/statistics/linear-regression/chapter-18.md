---
title: "18. Ridge, Lasso and Elastic Net"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 18. Ridge, Lasso and Elastic Net

### 18.1 Bias–variance trade-off

Mean squared error combines two sources of estimation error.

$$MSE(\hat\theta)=\operatorname{Var}(\hat\theta)+\operatorname{Bias}(\hat\theta)^2$$

Introducing bias can reduce MSE if the reduction in variance is large enough. Center the predictors and response and leave the intercept unpenalized.

### 18.2 Ridge derivation

Ridge minimizes the penalized objective

$$\|Y-X\beta\|_2^2+\lambda\|\beta\|_2^2$$

Setting the gradient $-2X^TY+2X^TX\beta+2\lambda\beta$ to zero gives

$$\hat\beta_R=(X^TX+\lambda I)^{-1}X^TY.$$

For positive lambda the matrix is positive definite even when X is rank deficient.

### 18.3 Bias

Let $A=X^TX$. Taking the conditional expectation gives

$$E[\hat\beta_R\mid X]=(A+\lambda I)^{-1}A\beta=\beta-\lambda(A+\lambda I)^{-1}\beta$$

Subtracting the true coefficient vector leaves the bias

$$-\lambda(A+\lambda I)^{-1}\beta$$

### 18.4 Variance

$$\operatorname{Cov}(\hat\beta_R\mid X)=\sigma^2(A+\lambda I)^{-1}A(A+\lambda I)^{-1}.$$

Diagonalize $A=Q\operatorname{diag}(d_j)Q^T$. Along eigenvector j, OLS variance is $\sigma^2/d_j$, Ridge variance is $\sigma^2d_j/(d_j+\lambda)^2$. For full rank, Ridge covariance is no larger in PSD order. Small eigenvalues are especially affected.

<div class="lr-lab" data-lab="ridge"></div>

### 18.5 Lasso

Lasso minimizes

$$\|Y-X\beta\|_2^2+\lambda\sum_j|\beta_j|$$

There is no general closed form. For an orthonormal design $X^TX=I$, set $z=X^TY$. The objective for one coordinate becomes

$$(\beta_j-z_j)^2+\lambda|\beta_j|$$

For a positive coefficient the derivative gives $z_j-\lambda/2$. For a negative coefficient it gives $z_j+\lambda/2$. At zero the subgradient condition is $|2z_j|\le\lambda$.

Combining the three cases gives

$$\hat\beta_j=\operatorname{sign}(z_j)\max(|z_j|-\lambda/2,0).$$

This soft-thresholding explains sparsity. Geometrically L2 has a smooth circular constraint, whereas L1 has a diamond with corners on coordinate axes.

<div class="lr-lab" data-lab="geometry"></div>

### 18.6 Bayesian interpretation

Gaussian likelihood with independent Gaussian prior $\beta_j\sim N(0,\tau^2)$ gives Ridge MAP with $\lambda=\sigma^2/\tau^2$ under the stated objective. Independent Laplace prior $p(\beta_j)\propto\exp(-|\beta_j|/b)$ gives Lasso MAP with $\lambda=2\sigma^2/b$.

### 18.7 Elastic Net

$$Q=\|Y-X\beta\|_2^2+\lambda_1\|\beta\|_1+\lambda_2\|\beta\|_2^2.$$

| Property | OLS | Ridge | Lasso | Elastic Net |
|---|---|---|---|---|
| Generally unbiased | Yes under exogeneity | No | No | No |
| Shrinkage | No | Yes | Yes | Yes |
| Feature selection | No | No | Yes | Yes |
| Multicollinearity | Unstable | Handles | Can be unstable | Handles |
| Closed form | Full rank | Yes | Generally no | Generally no |

---

[← 17. Generalized Least Squares](chapter-17.md) · [Series contents](index.md) · [19. Time-Series Regression →](chapter-19.md)
