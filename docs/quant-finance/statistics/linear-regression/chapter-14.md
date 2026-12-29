---
title: "14. Multicollinearity and VIF"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 14. Multicollinearity and VIF

Perfect multicollinearity means $\operatorname{rank}(X)<p$; coefficients are not uniquely identified. Near collinearity inflates uncertainty without necessarily introducing bias.

For centered standardized predictors with $X_1^TX_1=X_2^TX_2=n$, $X_1^TX_2=n\rho$,

$$X^TX=n\begin{pmatrix}1&\rho\\\rho&1\end{pmatrix},\qquad (X^TX)^{-1}=\frac1{n(1-\rho^2)}\begin{pmatrix}1&-\rho\\-\rho&1\end{pmatrix}.$$

Both slope variances equal $\sigma^2/[n(1-\rho^2)]$, diverging as $|\rho|\to1$.

With an intercept, regress predictor $X_j$ on the remaining predictors. Denote its auxiliary R-squared by $R_j^2$.

By FWL the residualized sum of squares is $S_{jj}(1-R_j^2)$, where $S_{jj}=\sum_i(X_{ij}-\bar X_j)^2$. The resulting variance inflation is

$$VIF_j=\frac1{1-R_j^2},\qquad \operatorname{Var}(\hat\beta_j\mid X)=\frac{\sigma^2}{S_{jj}}VIF_j.$$

| Auxiliary R² | VIF | Interpretation |
|---|---:|---|
| 0 | 1 | No linear dependence |
| 0.5 | 2 | Moderate inflation |
| 0.8 | 5 | Substantial inflation |
| 0.9 | 10 | High inflation |
| 0.99 | 100 | Severe inflation |
| 1 | Infinity | Perfect collinearity |

Thresholds 5 and 10 are heuristics. If $X^TX=Q\Lambda Q^T$, coefficient covariance is $\sigma^2Q\Lambda^{-1}Q^T$. Small eigenvalues correspond to large uncertainty, motivating Ridge. Nearly identical order-book factors may yield unstable combination weights.

<div class="lr-lab" data-lab="vif"></div>

---

[← 13. Multiple Linear Regression](chapter-13.md) · [Series contents](index.md) · [15. Heteroscedasticity and robust standard errors →](chapter-15.md)
