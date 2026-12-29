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

$R_{i,t}-R_{f,t}=\alpha_i+\sum_j\beta_{ij}F_{j,t}+\varepsilon_{i,t}$. Fama–French three-factor model uses MKT (market excess return), SMB (size), HML (value). RMW (profitability) and CMA (investment) extend it to five factors; MOM (momentum) appears in other extensions.

### 20.3 Time-series versus cross-sectional regression

Time series fixes asset i and estimates $r_{i,t}=\alpha_i+\beta_i^TF_t+\varepsilon_{i,t}$ across dates to measure exposures. Cross section fixes a date and estimates $r_{i,t+1}=\gamma_{0,t+1}+\gamma_{t+1}^Tz_{i,t}+\varepsilon_{i,t+1}$ across assets, where characteristics are known at time t. Coefficients describe the relationship with subsequent returns.

<div class="lr-lab" data-lab="panel"></div>

### 20.4 Factor neutralization

For raw alpha $a\in\mathbb R^N$ and full-rank exposure matrix $B\in\mathbb R^{N\times k}$, regress $a=B\gamma+u$. Then $\hat\gamma=(B^TB)^{-1}B^Ta$ and

$$a_{neutral}=[I-B(B^TB)^{-1}B^T]a,\qquad B^Ta_{neutral}=0.$$

This removes the projection onto the exposure subspace. Include an intercept where appropriate and avoid redundant industry dummy columns. Signal neutrality does not guarantee portfolio neutrality after sizing and constraints.

<div class="lr-lab" data-lab="neutral"></div>

### 20.5 Information coefficient

$IC_t=\operatorname{Corr}(f_{i,t},r_{i,t+1})$ across assets. In simple cross-sectional OLS with intercept, $b_t=IC_t s_{r,t+1}/s_{f,t}$ and $R_t^2=IC_t^2$ for Pearson IC and nonconstant variables. Spearman correlation is Rank IC. $ICIR=\overline{IC}/s_{IC}$ differs from portfolio information ratio (active return divided by tracking error).

### 20.6 Factor combination

For factor matrix $F=(f_1,\ldots,f_k)$, construct $a_{combo}=Fw$. Regress historical subsequent returns on historical factors: $r=Fw+\varepsilon$. OLS weights are $(F^TF)^{-1}F^Tr$; Ridge weights are $(F^TF+\lambda I)^{-1}F^Tr$. Center and scale consistently using training data only. Alternatives include equal weights, IC weights, Lasso and covariance-aware optimization.

### 20.7 Fama–MacBeth regression

First pass: estimate exposures $\hat\beta_i$ using $r_{i,t}=\alpha_i+\beta_i^TF_t+\varepsilon_{i,t}$. Second pass: at each date regress $r_{i,t}=\gamma_{0,t}+\hat\beta_i^T\lambda_t+u_{i,t}$. Average risk premiums $\bar\lambda=T^{-1}\sum_t\hat\lambda_t$. Under serially uncorrelated estimates, $SE(\bar\lambda_j)=s_{\lambda_j}/\sqrt T$. HAC may be appropriate for dependence; estimated first-stage exposures may require additional corrections. For forecasting, exposures must be estimated only using available past data.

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
