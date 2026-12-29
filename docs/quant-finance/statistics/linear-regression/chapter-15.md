---
title: "15. Heteroscedasticity and robust standard errors"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 15. Heteroscedasticity and robust standard errors

Homoscedasticity means $\operatorname{Var}(\varepsilon_i\mid X)=\sigma^2$. Heteroscedasticity allows a different variance $\sigma_i^2$ for each observation.

To see why the coefficients remain unbiased, write

$$\hat\beta=\beta+(X^TX)^{-1}X^T\varepsilon$$

The second term has zero conditional mean. OLS is generally no longer BLUE. With $\operatorname{Cov}(\varepsilon\mid X)=\Omega$, the covariance becomes

$$\operatorname{Cov}(\hat\beta\mid X)=(X^TX)^{-1}X^T\Omega X(X^TX)^{-1}.$$

This follows by applying $\operatorname{Cov}(A\varepsilon)=A\Omega A^T$. With uncorrelated errors of unequal variance, estimate the diagonal covariance using residual squares:

$$\widehat{\operatorname{Cov}}_{HC0}=(X^TX)^{-1}X^T\operatorname{diag}(e_i^2)X(X^TX)^{-1}.$$

| Estimator | Diagonal adjustment |
|---|---|
| HC0 | $e_i^2$ |
| HC1 | $ne_i^2/(n-p)$ |
| HC2 | $e_i^2/(1-h_{ii})$ |
| HC3 | $e_i^2/(1-h_{ii})^2$ |

Robust standard errors change inference, not coefficients; their justification is generally asymptotic. Diagnostics include residual plots, Breusch–Pagan and White tests. The studentized BP auxiliary regression of squared residuals yields $LM=nR_{aux}^2\xrightarrow{d}\chi_q^2$ under the null and regularity conditions. Time-varying financial volatility can invalidate conventional t-statistics.

<div class="lr-lab" data-lab="fan"></div>

---

[← 14. Multicollinearity and VIF](chapter-14.md) · [Series contents](index.md) · [16. Weighted Least Squares →](chapter-16.md)
