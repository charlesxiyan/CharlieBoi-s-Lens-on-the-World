---
title: "19. Time-Series Regression"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 19. Time-Series Regression

### 19.1 Serial correlation

In the model $Y_t=X_t^T\beta+\varepsilon_t$, the errors may follow an AR(1) process

$$\varepsilon_t=\rho\varepsilon_{t-1}+u_t$$

with white noise innovations and $|\rho|<1$. Stationarity gives $v=\rho^2v+\sigma_u^2$. Solving for the variance yields

$$v=\sigma_u^2/(1-\rho^2)$$

Applying the covariance recursion repeatedly gives

$$\operatorname{Corr}(\varepsilon_t,\varepsilon_{t-k})=\rho^{|k|}$$

Strict exogeneity, $E[\varepsilon_t\mid X_1,\ldots,X_T]=0$, preserves unbiasedness. Conventional standard errors and efficiency generally fail.

<div class="lr-lab" data-lab="acf"></div>

### 19.2 Newey–West HAC

Let $g_t=X_te_t$, $\Gamma_l=\sum_{t=l+1}^Tg_tg_{t-l}^T$. Then

$$\widehat{\operatorname{Cov}}_{NW}=(X^TX)^{-1}\hat S(X^TX)^{-1},\quad \hat S=\Gamma_0+\sum_{l=1}^Lw_l(\Gamma_l+\Gamma_l^T),\quad w_l=1-l/(L+1).$$

HAC adjusts for heteroscedasticity and autocorrelation under appropriate asymptotic conditions. L is the maximum lag.

### 19.3 Stationarity

Weak stationarity requires a constant mean and variance, $E[Y_t]=\mu$ and $\operatorname{Var}(Y_t)=\sigma^2$. The covariance depends only on the lag, independently of the date.

$$\operatorname{Cov}(Y_t,Y_{t-k})=\gamma(k)$$

### 19.4 Spurious regression

Independent random walks $X_t=X_{t-1}+u_t$, $Y_t=Y_{t-1}+v_t$ can exhibit high sample R-squared and apparently significant conventional t-statistics because of stochastic trends.

<div class="lr-lab" data-lab="walks"></div>

### 19.5 Unit root and ADF

Subtract $Y_{t-1}$ from both sides of $Y_t=\phi Y_{t-1}+\varepsilon_t$ to obtain

$$\Delta Y_t=(\phi-1)Y_{t-1}+\varepsilon_t$$

The augmented regression is

$$\Delta Y_t=c+\gamma Y_{t-1}+\sum_{j=1}^k\delta_j\Delta Y_{t-j}+\varepsilon_t.$$

The null $\gamma=0$ corresponds to a unit root; the statistic does not follow the usual Student t distribution.

### 19.6 Cointegration

If $X_t,Y_t\sim I(1)$ but $Y_t-\beta X_t\sim I(0)$ for some beta, the series are cointegrated. This motivates pairs trading but does not guarantee profitability.

---

[← 18. Ridge, Lasso and Elastic Net](chapter-18.md) · [Series contents](index.md) · [20. Financial Factor Regression →](chapter-20.md)
