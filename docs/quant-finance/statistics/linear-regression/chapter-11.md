---
title: "11. Classical interview questions (13)"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part III — Interview Preparation

# 11. Classical interview questions (13)

<div class="lr-progress"></div>

## C1. Is normality necessary for OLS?

??? success "Show solution"

    No. Zero conditional mean ensures unbiasedness; spherical covariance gives BLUE. Gaussianity gives exact finite-sample t and F inference.

## C2. Why do residuals sum to zero?

??? success "Show solution"

    The intercept normal equation is $\mathbf1^Te=0$. Without an intercept this is not guaranteed.

## C3. Are coefficients independent of residuals?

??? success "Show solution"

    Under Gaussian errors, $\operatorname{Cov}(A\varepsilon,M\varepsilon)=\sigma^2AM=0$, and joint normality implies independence. Without Gaussianity, zero covariance alone is insufficient.

## C4. Why does RSS have n-p degrees of freedom?

??? success "Show solution"

    The residual projection has rank n-p; orthogonal diagonalization reduces the normalized RSS to a sum of n-p independent squared standard normals.

## C5. When are intercept and slope independent?

??? success "Show solution"

    Under Gaussian errors and centered predictors, their covariance $-\sigma^2\bar X/S_{xx}$ is zero. Centering alone does not guarantee independence for non-Gaussian errors.

## C6. Can R-squared be negative?

??? success "Show solution"

    Not for in-sample OLS with intercept and positive TSS. It can be negative out of sample or for models without an intercept when evaluated against the mean baseline.

## C7. What happens under multicollinearity?

??? success "Show solution"

    Perfect collinearity destroys unique coefficient identification. Near collinearity inflates variance through small eigenvalues of the Gram matrix.

## C8. Does heteroscedasticity bias OLS?

??? success "Show solution"

    Not under zero conditional mean. It generally invalidates classical standard errors and reduces efficiency.

## C9. Does zero correlation imply zero conditional mean?

??? success "Show solution"

    No. For standard normal X, $\varepsilon=X^2-1$ is uncorrelated with X but has nonzero conditional mean.

## C10. Confidence interval versus prediction interval?

??? success "Show solution"

    Mean confidence intervals account for estimation uncertainty $\sigma^2h_0$; prediction intervals also account for new observation noise, giving $\sigma^2(1+h_0)$.

## C11. Why is Gaussian MLE equivalent to OLS?

??? success "Show solution"

    For fixed variance, log likelihood is a constant minus RSS divided by twice the variance. Maximizing it minimizes RSS. The variance MLE uses n, not n-p.

## C12. Does adding a predictor improve the model?

??? success "Show solution"

    Training RSS cannot increase and training R-squared cannot decrease for nested OLS models. Adjusted and out-of-sample R-squared can decrease.

## C13. Advanced problem: lower bound of OLS variance

Let A be positive definite and $u_j$ the jth coordinate vector. Prove $[A^{-1}]_{jj}\ge1/A_{jj}$ and use it for a design with entries in $\{-1,0,1\}$.

??? success "Show solution"

    By Cauchy–Schwarz on $A^{1/2}u_j$ and $A^{-1/2}u_j$,

    $$1=(u_j^Tu_j)^2\le (u_j^TAu_j)(u_j^TA^{-1}u_j)=A_{jj}[A^{-1}]_{jj}.$$

    Hence $[A^{-1}]_{jj}\ge1/A_{jj}$. Equality holds exactly when $u_j$ is an eigenvector of A. For $A=X^TX$,

    $$\operatorname{Var}(\hat\beta_j\mid X)=\sigma^2[A^{-1}]_{jj}\ge\frac{\sigma^2}{\sum_iX_{ij}^2}\ge\frac{\sigma^2}{n}.$$

    Equality in both inequalities requires no zeros in column j and orthogonality of that column to every other column (assuming positive error variance).

---

[← 20. Financial Factor Regression](chapter-20.md) · [Series contents](index.md) · [Advanced interview questions (20) →](advanced-interview.md)
