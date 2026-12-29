---
title: "Advanced interview questions (20)"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part III — Interview Preparation

# Advanced interview questions (20)

<div class="lr-progress"></div>

## A1. Why does multicollinearity increase OLS variance?

??? success "Show solution"

    Strong linear dependence creates small eigenvalues in XᵀX. Its inverse consequently has large eigenvalues, increasing parameter uncertainty.

## A2. Does multicollinearity introduce bias?

??? success "Show solution"

    No, provided zero conditional mean and identifiability hold. It primarily affects variance and numerical stability.

## A3. What is omitted variable bias?

??? success "Show solution"

    The included coefficient may absorb the effect of an omitted variable that affects the response and is correlated with the included predictor.

## A4. Explain the Frisch–Waugh–Lovell theorem.

??? success "Show solution"

    A coefficient block in multiple regression can be obtained by residualizing both the response and the relevant predictors against the remaining predictors, then regressing the residualized variables.

## A5. Is OLS unbiased under heteroscedasticity?

??? success "Show solution"

    Yes, if the errors have zero conditional mean. However, OLS is generally inefficient and conventional standard errors are invalid.

## A6. Do robust standard errors change regression coefficients?

??? success "Show solution"

    No. They change the estimated covariance matrix, standard errors, test statistics and confidence intervals.

## A7. What is the difference between WLS and GLS?

??? success "Show solution"

    WLS handles diagonal error covariance matrices with unequal variances. GLS also accommodates nonzero off-diagonal error covariances.

## A8. Why can Ridge Regression outperform OLS?

??? success "Show solution"

    Ridge introduces bias but reduces variance. The reduction in variance can outweigh the squared bias and improve MSE.

## A9. Why does Ridge solve the singular matrix problem?

??? success "Show solution"

    Adding λI shifts every eigenvalue of XᵀX upward by λ. For λ > 0, the resulting matrix is positive definite.

## A10. Why can Lasso produce exactly zero coefficients?

??? success "Show solution"

    The L1 penalty is nondifferentiable at zero. Its subgradient condition allows an interval of gradients to correspond to a zero coefficient.

## A11. Is Ridge Regression BLUE?

??? success "Show solution"

    Generally no. Ridge is biased and therefore does not belong to the class of linear unbiased estimators considered by Gauss–Markov.

## A12. What is the Bayesian interpretation of Ridge and Lasso?

??? success "Show solution"

    Under Gaussian observation errors, Ridge corresponds to MAP estimation with a Gaussian prior, while Lasso corresponds to MAP estimation with a Laplace prior.

## A13. What is the difference between White and Newey–West standard errors?

??? success "Show solution"

    White-type estimators account for heteroscedasticity. Newey–West estimators also account for serial dependence under suitable assumptions.

## A14. Why can independent random walks have high R-squared?

??? success "Show solution"

    Their nonstationary stochastic trends may appear related in finite samples, while conventional regression inference no longer has its usual distribution.

## A15. What is the difference between correlation and cointegration?

??? success "Show solution"

    Correlation measures association. Cointegration requires a stationary linear combination of nonstationary series.

## A16. How do you neutralize an alpha factor against market beta?

??? success "Show solution"

    Regress the alpha signal on market beta, usually with an intercept, and retain the residuals. The residualized signal is orthogonal to the included exposures.

## A17. What is the relationship between IC and R-squared?

??? success "Show solution"

    For simple cross-sectional OLS with an intercept and nonconstant variables, R² equals the square of Pearson IC.

## A18. Why might a factor with a high t-statistic be unprofitable?

??? success "Show solution"

    Statistical significance does not account for transaction costs, turnover, market impact, capacity or the economic magnitude of the signal.

## A19. What happens when two alpha factors are almost identical?

??? success "Show solution"

    Their individual regression weights become difficult to identify precisely. Regularization, dimensionality reduction or removing redundant factors may improve stability.

## A20. Why should we avoid random train-test splits in financial forecasting?

??? success "Show solution"

    Random splitting can allow future observations or overlapping labels to influence model training, creating information leakage and optimistic performance estimates.

---

[← 11. Classical interview questions (13)](chapter-11.md) · [Series contents](index.md) · [Proof questions →](proofs.md)
