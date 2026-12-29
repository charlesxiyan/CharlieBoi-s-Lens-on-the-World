---
title: "13. Multiple Linear Regression"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 13. Multiple Linear Regression

### 13.1 Model specification

With several predictors, the model for one observation is

$$Y_i=\beta_0+\beta_1X_{i1}+\cdots+\beta_kX_{ik}+\varepsilon_i$$

In matrix form this is $Y=X\beta+\varepsilon$, with $p=k+1$ parameters. The OLS estimate is $(X^TX)^{-1}X^TY$.

Holding the other predictors constant, each slope describes a partial association.

$$\partial E[Y\mid X]/\partial X_j=\beta_j$$

A causal interpretation requires additional assumptions.

### 13.2 Omitted variable bias

Suppose $Y=\beta_0+\beta_1X_1+\beta_2X_2+\varepsilon$, but fit $Y=\gamma_0+\gamma_1X_1+u$. Under exogeneity of the original error,

$$\begin{aligned}\gamma_1&=\frac{\operatorname{Cov}(X_1,Y)}{\operatorname{Var}(X_1)}\\&=\frac{\operatorname{Cov}(X_1,\beta_0+\beta_1X_1+\beta_2X_2+\varepsilon)}{\operatorname{Var}(X_1)}\\&=\beta_1+\beta_2\frac{\operatorname{Cov}(X_1,X_2)}{\operatorname{Var}(X_1)}.\end{aligned}$$

Subtracting the true slope gives the omitted variable bias.

$$\boxed{\gamma_1-\beta_1=\beta_2\operatorname{Cov}(X_1,X_2)/\operatorname{Var}(X_1)}$$

Bias arises when the omitted variable affects the response and is correlated with the included predictor. For example, a momentum regression that omits market exposure may capture market risk as well as momentum.

<div class="lr-lab" data-lab="bias"></div>

### 13.3 Frisch–Waugh–Lovell theorem

To isolate the second block of coefficients, begin with

$$Y=X_1\beta_1+X_2\beta_2+\varepsilon$$

Define the residual maker for the first block.

$$M_1=I-X_1(X_1^TX_1)^{-1}X_1^T$$

Since $M_1X_1=0$, multiplying through removes that block.

$$M_1Y=M_1X_2\beta_2+M_1\varepsilon$$

Equivalently, minimizing over $\beta_1$ for fixed $\beta_2$ yields the profiled objective $\|M_1(Y-X_2\beta_2)\|^2$. Symmetry and idempotence give

$$\boxed{\hat\beta_2=(X_2^TM_1X_2)^{-1}X_2^TM_1Y}.$$

Regress Y on X1, regress X2 on X1, then regress residualized Y on residualized X2. This partialling-out procedure underlies market, industry and size neutralization.

<div class="lr-lab" data-lab="fwl"></div>

### 13.4 Joint hypothesis testing

For $q$ independent linear restrictions $H_0:R\beta=r$, compare restricted and unrestricted RSS. Under classical Gaussian assumptions,

$$F=\frac{(RSS_R-RSS_U)/q}{RSS_U/(n-p)}\sim F_{q,n-p}.$$

For a single restriction, $F=t^2$.

---

[← 10. Matrix formulation](chapter-10.md) · [Series contents](index.md) · [14. Multicollinearity and VIF →](chapter-14.md)
