---
title: "20. Financial Factor Regression"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part II — Advanced Linear Regression

# 20. Financial Factor Regression

### 20.1 CAPM

$$R_{i,t}-R_{f,t}=\alpha_i+\beta_i(R_{m,t}-R_{f,t})+\varepsilon_{i,t},\quad \beta_i=\frac{\operatorname{Cov}(R_i-R_f,R_m-R_f)}{\operatorname{Var}(R_m-R_f)}.$$

Alpha measures average excess performance unexplained by the specified market factor.

### 20.2 Multi-factor models

A multi-factor model explains excess returns through several exposures.

$$R_{i,t}-R_{f,t}=\alpha_i+\sum_j\beta_{ij}F_{j,t}+\varepsilon_{i,t}$$

The Fama–French three-factor model uses MKT (market excess return), SMB (size) and HML (value). RMW (profitability) and CMA (investment) extend it to five factors. Other extensions include MOM (momentum).

### 20.3 Time-series versus cross-sectional regression

**Time series.** Fix asset i and estimate its exposures across dates.

$$r_{i,t}=\alpha_i+\beta_i^TF_t+\varepsilon_{i,t}$$

**Cross section.** Fix a date and compare assets using characteristics known at time t.

$$r_{i,t+1}=\gamma_{0,t+1}+\gamma_{t+1}^Tz_{i,t}+\varepsilon_{i,t+1}$$

The coefficients describe the relationship with subsequent returns.

<div class="lr-lab" data-lab="panel"></div>

### 20.4 Factor neutralization

For raw alpha $a\in\mathbb R^N$ and full-rank exposure matrix $B\in\mathbb R^{N\times k}$, regress $a=B\gamma+u$. Then $\hat\gamma=(B^TB)^{-1}B^Ta$ and

$$a_{neutral}=[I-B(B^TB)^{-1}B^T]a,\qquad B^Ta_{neutral}=0.$$

This removes the projection onto the exposure subspace. Include an intercept where appropriate and avoid redundant industry dummy columns. Signal neutrality does not guarantee portfolio neutrality after sizing and constraints.

<div class="lr-lab" data-lab="neutral"></div>

### 20.5 Information coefficient

The information coefficient measures cross-sectional correlation across assets.

$$IC_t=\operatorname{Corr}(f_{i,t},r_{i,t+1})$$

In simple cross-sectional OLS with an intercept, Pearson IC and nonconstant variables give

$$b_t=IC_t s_{r,t+1}/s_{f,t},\qquad R_t^2=IC_t^2$$

Spearman correlation gives Rank IC. The ratio $ICIR=\overline{IC}/s_{IC}$ differs from the portfolio information ratio, which divides active return by tracking error.

### 20.6 Factor combination

For a factor matrix $F=(f_1,\ldots,f_k)$, construct $a_{combo}=Fw$. Regress historical subsequent returns on historical factors.

$$r=Fw+\varepsilon$$

The OLS and Ridge weights, respectively, are

$$(F^TF)^{-1}F^Tr,\qquad (F^TF+\lambda I)^{-1}F^Tr$$

Center and scale consistently using training data only. Alternatives include equal weights, IC weights, Lasso and covariance-aware optimization.

### 20.7 Fama–MacBeth regression

**First pass.** Estimate each asset’s exposures $\hat\beta_i$ over time.

$$r_{i,t}=\alpha_i+\beta_i^TF_t+\varepsilon_{i,t}$$

**Second pass.** At each date, run a cross-sectional regression.

$$r_{i,t}=\gamma_{0,t}+\hat\beta_i^T\lambda_t+u_{i,t}$$

Average the estimated risk premiums across dates.

$$\bar\lambda=T^{-1}\sum_t\hat\lambda_t$$

For serially uncorrelated estimates the standard error is

$$SE(\bar\lambda_j)=s_{\lambda_j}/\sqrt T$$

HAC may be appropriate for dependence. Estimated first-stage exposures may require additional corrections. For forecasting, estimate exposures using only available past data.

### 20.8 Practical pitfalls

| Pitfall | Consequence |
|---|---|
| Look-ahead bias | Information unavailable at prediction time |
| Survivorship bias | Optimistic historical results |
| Multicollinearity | Unstable weights |
| Nonstationarity | Changing market relationships |
| Data snooping | Inflated significance |
| Overlapping labels | Serial dependence |
| Transaction costs | Predictability may not be profitable |
| Outliers | Dominate squared-error optimization |

Use chronological training, validation and test partitions; overlapping labels may require purging or embargo.

<div class="lr-lab" data-lab="timeline"></div>

---

[← 19. Time-Series Regression](chapter-19.md) · [Series contents](index.md) · [11. Classical interview questions (13) →](chapter-11.md)
